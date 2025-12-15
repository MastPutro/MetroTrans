<?php

namespace App\Http\Controllers;

use App\Models\Absensi;
use App\Models\AbsensiReport;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Inertia\Inertia;
use Carbon\Carbon;
use App\Models\JadwalShift;

class AbsensiController extends Controller
{
    /**
     * Handle Check In
     * 
     * @param Request $request
     * @return \Illuminate\Http\RedirectResponse
     */
    public function checkIn(Request $request)
    {
        // Validasi data yang masuk - HAPUS validasi waktu_masuk dan tanggal_masuk
        $validator = Validator::make($request->all(), [
            'idcard' => 'required|string|max:50',
            'nama' => 'required|string|max:255',
            'telepon' => 'required|string|max:20',
            'jabatan' => 'required|string|max:100',
            'latitude' => 'required|string',
            'longitude' => 'required|string',
            'status' => 'required|string|in:aktif,nonaktif',
            'is_update' => 'boolean',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        try {
            $isUpdate = $request->input('is_update', false);

            // Ambil waktu sekarang menggunakan timezone dari config/app.php
            $waktuMasuk = Carbon::now();
            $tanggalMasuk = Carbon::now()->toDateString();

            // Jika ini adalah update (user dengan status nonaktif check in lagi)
            if ($isUpdate) {
                // Cari record terakhir user dengan status nonaktif
                $existingAbsen = Absensi::where('idcard', $request->idcard)
                    ->where('status', 'nonaktif')
                    ->orderBy('created_at', 'desc')
                    ->first();

                if ($existingAbsen) {
                    // Update record yang sudah ada
                    $existingAbsen->update([
                        'latitude' => $request->latitude,
                        'longitude' => $request->longitude,
                        'waktu_masuk' => $waktuMasuk,
                        'tanggal_masuk' => $tanggalMasuk,
                        'waktu_keluar' => null,
                        'tanggal_keluar' => null,
                        'status' => $request->status,
                        'lama_kerja' => '0',
                        'keterangan' => 'Check In kembali',
                    ]);

                    return back()->with('success', 'Check In berhasil! Selamat bekerja kembali.');
                }
            }

            // Cek apakah user sudah check in dengan status aktif hari ini
            $activeAbsen = Absensi::where('idcard', $request->idcard)
                ->where('tanggal_masuk', $tanggalMasuk)
                ->where('status', 'aktif')
                ->first();

            if ($activeAbsen) {
                return back()->with('error', 'Anda sudah melakukan Check In hari ini dan masih dalam status aktif.');
            }

            // Buat record absensi baru
            $absen = Absensi::create([
                'site' => $request->site,
                'idcard' => $request->idcard,
                'nama' => $request->nama,
                'jabatan' => $request->jabatan,
                'telepon' => $request->telepon,
                'latitude' => $request->latitude,
                'longitude' => $request->longitude,
                'waktu_masuk' => $waktuMasuk,
                'tanggal_masuk' => $tanggalMasuk,
                'status' => $request->status,
                'waktu_keluar' => null,
                'tanggal_keluar' => null,
                'lama_kerja' => '0',
                'keterangan' => 'Check In berhasil',
                'detail_shift' => 'Regular',
                'foto' => '',
            ]);

            return back()->with('success', 'Check In berhasil!');

        } catch (\Exception $e) {
            Log::error('Error Check In: ' . $e->getMessage());
            return back()->with('error', 'Terjadi kesalahan saat Check In. Silakan coba lagi.');
        }
    }

    /**
 * Handle Check Out
 * 
 * @param Request $request
 * @return \Illuminate\Http\RedirectResponse
 */
public function checkOut(Request $request)
{
    // Validasi data yang masuk
    $validator = Validator::make($request->all(), [
        'idcard' => 'required|string|max:50',
        'nama' => 'required|string|max:255',
        'telepon' => 'required|string|max:20',
        'jabatan' => 'required|string|max:100',
        'status' => 'required|string|in:aktif,nonaktif',
    ]);

    if ($validator->fails()) {
        return back()->withErrors($validator)->withInput();
    }

    DB::beginTransaction();
    
    try {
        // Ambil waktu sekarang menggunakan timezone dari config/app.php
        $waktuKeluar = Carbon::now();
        $tanggalKeluar = Carbon::now()->toDateString();

        // PERBAIKAN: Cari record absensi TERAKHIR yang masih aktif (belum check out)
        // Tidak peduli kapan tanggal_masuk-nya
        $absen = Absensi::where('idcard', $request->idcard)
            ->where('status', 'aktif') // Status masih aktif
            ->whereNull('waktu_keluar') // Belum check out
            ->orderBy('waktu_masuk', 'desc') // Ambil yang terakhir
            ->first();

        if (!$absen) {
            return back()->with('error', 'Data Check In tidak ditemukan atau Anda sudah Check Out.');
        }

        // Hitung lama kerja dalam jam
        $waktuMasuk = Carbon::parse($absen->waktu_masuk);
        $interval = $waktuMasuk->diff($waktuKeluar);
        
        // Format lama kerja: "8 jam 30 menit"
        $lamaKerjaJam = $interval->h + ($interval->days * 24); // Tambahkan days * 24 untuk handle lintas hari
        $lamaKerjaMenit = $interval->i;
        $lamaKerja = $lamaKerjaJam . ' jam ' . $lamaKerjaMenit . ' menit';
        
        // Total menit untuk keperluan kalkulasi
        $totalMenit = ($lamaKerjaJam * 60) + $lamaKerjaMenit;

        // Update record absensi
        $absen->update([
            'waktu_keluar' => $waktuKeluar,
            'tanggal_keluar' => $tanggalKeluar,
            'status' => $request->status, // Ubah status menjadi 'nonaktif'
            'lama_kerja' => $lamaKerja,
            'keterangan' => 'Check Out berhasil',
        ]);

        // Otomatis buat laporan absensi
        $this->createAbsensiReport($absen, $totalMenit);

        DB::commit();

        return back()->with('success', 'Check Out berhasil! Lama kerja: ' . $lamaKerja);

    } catch (\Exception $e) {
        DB::rollBack();
        Log::error('Error Check Out: ' . $e->getMessage());
        return back()->with('error', 'Terjadi kesalahan saat Check Out. Silakan coba lagi.');
    }
}

    /**
     * Buat laporan absensi otomatis setelah check out
     * 
     * @param Absensi $absen
     * @param int $totalMenit
     * @return AbsensiReport|null
     */
    private function createAbsensiReport(Absensi $absen, int $totalMenit)
    {
        try {
            // Tentukan status kehadiran berdasarkan waktu
            $statusKehadiran = $this->determineStatusKehadiran($absen->waktu_masuk, $absen->waktu_keluar, $totalMenit);

            // Buat record di tabel absensi_reports
            $report = AbsensiReport::create([
                'absensi_id' => $absen->id,
                'site' => $absen->site,
                'idcard' => $absen->idcard,
                'nama' => $absen->nama,
                'jabatan' => $absen->jabatan,
                'telepon' => $absen->telepon,
                'latitude_masuk' => $absen->latitude,
                'longitude_masuk' => $absen->longitude,
                'waktu_masuk' => $absen->waktu_masuk,
                'tanggal_masuk' => $absen->tanggal_masuk,
                'waktu_keluar' => $absen->waktu_keluar,
                'tanggal_keluar' => $absen->tanggal_keluar,
                'lama_kerja' => $absen->lama_kerja,
                'lama_kerja_menit' => $totalMenit,
                'status_kehadiran' => $statusKehadiran,
                'detail_shift' => $absen->detail_shift,
                'keterangan' => $absen->keterangan,
                'foto' => $absen->foto,
            ]);

            Log::info('Absensi Report created successfully', [
                'report_id' => $report->id,
                'absensi_id' => $absen->id,
                'idcard' => $absen->idcard
            ]);

            return $report;

        } catch (\Exception $e) {
            Log::error('Error creating Absensi Report: ' . $e->getMessage(), [
                'absensi_id' => $absen->id,
                'idcard' => $absen->idcard
            ]);
            
            // Tidak throw exception agar tidak mengganggu proses check out
            return null;
        }
    }

    /**
     * Tentukan status kehadiran berdasarkan waktu masuk dan keluar
     * 
     * @param string $waktuMasuk
     * @param string $waktuKeluar
     * @param int $totalMenit
     * @return string
     */
    private function determineStatusKehadiran($waktuMasuk, $waktuKeluar, $totalMenit)
    {
        // Atur batas waktu (sesuaikan dengan kebijakan perusahaan)
        $batasTerlambat = '08:15:00'; // Terlambat jika masuk setelah jam 08:15
        $batasPulangAwal = 480; // Pulang awal jika kerja kurang dari 8 jam (480 menit)

        $jamMasuk = Carbon::parse($waktuMasuk)->format('H:i:s');

        // Cek apakah terlambat
        if ($jamMasuk > $batasTerlambat) {
            return 'terlambat';
        }

        // Cek apakah pulang awal
        if ($totalMenit < $batasPulangAwal) {
            return 'pulang_awal';
        }

        return 'hadir';
    }

    // /**
    //  * Tampilkan dashboard dengan data absensi
    //  * 
    //  * @return \Inertia\Response
    //  */
    // public function index()
    // {
    //     try {
    //         // Ambil data absensi hari ini
    //         $today = Carbon::now()->toDateString();
    //         $absensi = Absensi::where('tanggal_masuk', $today)
    //             ->orderBy('waktu_masuk', 'asc')
    //             ->get();

    //         return Inertia::render('Dashboard', [
    //             'absensi' => $absensi,
    //         ]);

    //     } catch (\Exception $e) {
    //         Log::error('Error loading dashboard: ' . $e->getMessage());
    //         return Inertia::render('Dashboard', [
    //             'absensi' => [],
    //         ]);
    //     }
    // }

    /**
     * Tampilkan dashboard dengan data absensi dan jadwal shift
     * 
     * @return \Inertia\Response
     */
    public function index(Request $request)
    {
        try {
            $user = $request->user();
            $site = $user->site;
            
            // Ambil data absensi hari ini
            $today = Carbon::now()->toDateString();
            $absensi = Absensi::where('tanggal_masuk', $today)
                ->where('site', $site)
                ->orderBy('waktu_masuk', 'asc')
                ->get();

            // Ambil bulan dan tahun saat ini
            $currentMonth = Carbon::now()->month;
            $currentYear = Carbon::now()->year;

            // Ambil jadwal shift untuk bulan ini
            $jadwalShift = JadwalShift::bySite($site)
                ->byMonthYear($currentMonth, $currentYear)
                ->with('user:id,name,foto,jabatan,whatsapp')
                ->orderBy('tanggal', 'asc')
                ->get()
                ->map(function ($shift) {
                    // Format foto URL
                    if ($shift->user && $shift->user->foto && !str_starts_with($shift->user->foto, 'http')) {
                        if (!str_starts_with($shift->user->foto, '/storage/')) {
                            $shift->user->foto = \Storage::url('profile-photos/' . $shift->user->foto);
                        }
                    }
                    return $shift;
                })
                ->groupBy(function ($shift) {
                    return $shift->tanggal->format('Y-m-d');
                });

            return Inertia::render('Dashboard', [
                'absensi' => $absensi,
                'jadwalShift' => $jadwalShift,
                'currentMonth' => $currentMonth,
                'currentYear' => $currentYear,
            ]);

        } catch (\Exception $e) {
            Log::error('Error loading dashboard: ' . $e->getMessage());
            return Inertia::render('Dashboard', [
                'absensi' => [],
                'jadwalShift' => [],
                'currentMonth' => Carbon::now()->month,
                'currentYear' => Carbon::now()->year,
            ]);
        }
    }

    /**
     * Generate laporan absensi
     * 
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function generateReport(Request $request)
    {
        try {
            $startDate = $request->input('start_date', Carbon::now()->startOfMonth()->toDateString());
            $endDate = $request->input('end_date', Carbon::now()->toDateString());

            // Ambil data dari tabel absensi_reports
            $reports = AbsensiReport::whereBetween('tanggal_masuk', [$startDate, $endDate])
                ->orderBy('tanggal_masuk', 'desc')
                ->orderBy('waktu_masuk', 'asc')
                ->get();

            // Return sebagai JSON atau generate PDF
            return response()->json([
                'success' => true,
                'data' => $reports,
                'summary' => [
                    'total' => $reports->count(),
                    'hadir' => $reports->where('status_kehadiran', 'hadir')->count(),
                    'terlambat' => $reports->where('status_kehadiran', 'terlambat')->count(),
                    'pulang_awal' => $reports->where('status_kehadiran', 'pulang_awal')->count(),
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error generating report: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Gagal generate report',
            ], 500);
        }
    }
    

    /**
     * Ambil detail laporan absensi per user
     * 
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function getUserReport(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'idcard' => 'required|string|max:50',
            'start_date' => 'nullable|date',
            'end_date' => 'nullable|date',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $query = AbsensiReport::where('idcard', $request->idcard);

            if ($request->has('start_date') && $request->has('end_date')) {
                $query->whereBetween('tanggal_masuk', [$request->start_date, $request->end_date]);
            }

            $reports = $query->orderBy('tanggal_masuk', 'desc')->get();

            return response()->json([
                'success' => true,
                'data' => $reports,
                'summary' => [
                    'total_hari' => $reports->count(),
                    'total_jam_kerja' => $reports->sum('lama_kerja_menit') / 60,
                    'rata_rata_jam_kerja' => $reports->count() > 0 ? ($reports->sum('lama_kerja_menit') / 60) / $reports->count() : 0,
                ]
            ]);

        } catch (\Exception $e) {
            Log::error('Error getting user report: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil laporan user',
            ], 500);
        }
    }
}