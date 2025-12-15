<?php

namespace App\Http\Controllers;

use App\Models\JadwalShift;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;
use Carbon\Carbon;

class JadwalShiftController extends Controller
{
    /**
     * Display the shift schedule page
     */
    public function index(Request $request)
    {
        try {
            $user = $request->user();
            
            // Pastikan user memiliki site
            if (!$user || !$user->site) {
                return Inertia::render('Karyawan/JadwalShift', [
                    'karyawan' => [],
                    'jadwalShift' => [],
                    'currentBulan' => now()->month,
                    'currentTahun' => now()->year,
                    'site' => '',
                ]);
            }

            $site = $user->site;

            // Default bulan dan tahun saat ini
            $bulan = $request->input('bulan', now()->month);
            $tahun = $request->input('tahun', now()->year);

            // Ambil semua karyawan yang berada di site yang sama
            $karyawan = User::where('site', $site)
                ->orderBy('name', 'asc')
                ->get(['id', 'name', 'idcard', 'jabatan', 'foto'])
                ->map(function ($user) {
                    if ($user->foto && !str_starts_with($user->foto, 'http')) {
                        if (!str_starts_with($user->foto, '/storage/')) {
                            $user->foto = \Storage::url('profile-photos/' . $user->foto);
                        }
                    }
                    return $user;
                });

            // Ambil jadwal shift yang sudah ada untuk bulan dan tahun tersebut
            $jadwalShift = JadwalShift::bySite($site)
                ->byMonthYear($bulan, $tahun)
                ->orderBy('tanggal', 'asc')
                ->get()
                ->groupBy('user_id')
                ->map(function ($shifts) {
                    return $shifts->values(); // Convert to array
                });

            return Inertia::render('Karyawan/JadwalShift', [
                'karyawan' => $karyawan,
                'jadwalShift' => $jadwalShift,
                'currentBulan' => (int) $bulan,
                'currentTahun' => (int) $tahun,
                'site' => $site,
            ]);

        } catch (\Exception $e) {
            Log::error('Error loading jadwal shift: ' . $e->getMessage());
            
            $user = $request->user();
            
            return Inertia::render('Karyawan/JadwalShift', [
                'karyawan' => [],
                'jadwalShift' => [],
                'currentBulan' => now()->month,
                'currentTahun' => now()->year,
                'site' => $user->site ?? '',
            ]);
        }
    }

    /**
     * Store or update shift schedule for a month
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'bulan' => 'required|integer|min:1|max:12',
            'tahun' => 'required|integer|min:2024|max:2100',
            'shifts' => 'required|array',
            'shifts.*.user_id' => 'required|exists:users,id',
            'shifts.*.idcard' => 'required|string',
            'shifts.*.nama' => 'required|string',
            'shifts.*.tanggal' => 'required|date',
            'shifts.*.shift' => 'required|in:pagi,sore,malam,libur',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        DB::beginTransaction();

        try {
            $user = $request->user();
            $site = $user->site;
            $bulan = $request->bulan;
            $tahun = $request->tahun;
            $shifts = $request->shifts;

            $successCount = 0;
            $errorCount = 0;

            foreach ($shifts as $shiftData) {
                try {
                    // Ambil jam kerja berdasarkan shift
                    $jamKerja = JadwalShift::getJamKerja($shiftData['shift']);

                    // Update or create jadwal shift
                    JadwalShift::updateOrCreate(
                        [
                            'user_id' => $shiftData['user_id'],
                            'tanggal' => $shiftData['tanggal'],
                        ],
                        [
                            'site' => $site,
                            'idcard' => $shiftData['idcard'],
                            'nama' => $shiftData['nama'],
                            'bulan' => $bulan,
                            'tahun' => $tahun,
                            'shift' => $shiftData['shift'],
                            'jam_masuk' => $jamKerja['masuk'],
                            'jam_keluar' => $jamKerja['keluar'],
                            'keterangan' => $shiftData['keterangan'] ?? null,
                        ]
                    );

                    $successCount++;
                } catch (\Exception $e) {
                    Log::error('Error saving shift: ' . $e->getMessage(), [
                        'shift_data' => $shiftData
                    ]);
                    $errorCount++;
                }
            }

            DB::commit();

            if ($errorCount > 0) {
                return back()->with('warning', "Jadwal shift berhasil disimpan. {$successCount} berhasil, {$errorCount} gagal.");
            }

            return back()->with('success', "Jadwal shift berhasil disimpan! Total: {$successCount} shift.");

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error storing jadwal shift: ' . $e->getMessage());
            return back()->with('error', 'Terjadi kesalahan saat menyimpan jadwal shift.');
        }
    }

    /**
     * Get shift schedule for specific month and year
     */
    public function getByMonth(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'bulan' => 'required|integer|min:1|max:12',
            'tahun' => 'required|integer|min:2024|max:2100',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validasi gagal',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $user = $request->user();
            $site = $user->site;
            $bulan = $request->bulan;
            $tahun = $request->tahun;

            $jadwalShift = JadwalShift::bySite($site)
                ->byMonthYear($bulan, $tahun)
                ->orderBy('tanggal', 'asc')
                ->get()
                ->groupBy('user_id');

            return response()->json([
                'success' => true,
                'data' => $jadwalShift,
            ]);

        } catch (\Exception $e) {
            Log::error('Error getting jadwal shift: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Gagal mengambil jadwal shift',
            ], 500);
        }
    }

    /**
     * Delete shift schedule for a specific month
     */
    public function deleteMonth(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'bulan' => 'required|integer|min:1|max:12',
            'tahun' => 'required|integer|min:2024|max:2100',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator);
        }

        try {
            $user = $request->user();
            $site = $user->site;
            $bulan = $request->bulan;
            $tahun = $request->tahun;

            $deleted = JadwalShift::bySite($site)
                ->byMonthYear($bulan, $tahun)
                ->delete();

            return back()->with('success', "Jadwal shift untuk bulan {$bulan}/{$tahun} berhasil dihapus. Total: {$deleted} shift.");

        } catch (\Exception $e) {
            Log::error('Error deleting jadwal shift: ' . $e->getMessage());
            return back()->with('error', 'Gagal menghapus jadwal shift.');
        }
    }

    /**
     * Copy shift schedule from one month to another
     */
    public function copyMonth(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'from_bulan' => 'required|integer|min:1|max:12',
            'from_tahun' => 'required|integer|min:2024|max:2100',
            'to_bulan' => 'required|integer|min:1|max:12',
            'to_tahun' => 'required|integer|min:2024|max:2100',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator);
        }

        DB::beginTransaction();

        try {
            $user = $request->user();
            $site = $user->site;

            // Ambil jadwal shift dari bulan asal
            $sourceShifts = JadwalShift::bySite($site)
                ->byMonthYear($request->from_bulan, $request->from_tahun)
                ->get();

            if ($sourceShifts->isEmpty()) {
                return back()->with('error', 'Tidak ada jadwal shift di bulan asal.');
            }

            $successCount = 0;

            foreach ($sourceShifts as $sourceShift) {
                // Hitung tanggal yang sesuai di bulan tujuan
                $sourceDate = Carbon::parse($sourceShift->tanggal);
                $targetDate = Carbon::create($request->to_tahun, $request->to_bulan, $sourceDate->day);

                // Skip jika tanggal tidak valid (misal: 30 Feb)
                if ($targetDate->month != $request->to_bulan) {
                    continue;
                }

                JadwalShift::updateOrCreate(
                    [
                        'user_id' => $sourceShift->user_id,
                        'tanggal' => $targetDate,
                    ],
                    [
                        'site' => $site,
                        'idcard' => $sourceShift->idcard,
                        'nama' => $sourceShift->nama,
                        'bulan' => $request->to_bulan,
                        'tahun' => $request->to_tahun,
                        'shift' => $sourceShift->shift,
                        'jam_masuk' => $sourceShift->jam_masuk,
                        'jam_keluar' => $sourceShift->jam_keluar,
                        'keterangan' => $sourceShift->keterangan,
                    ]
                );

                $successCount++;
            }

            DB::commit();

            return back()->with('success', "Jadwal shift berhasil disalin! Total: {$successCount} shift.");

        } catch (\Exception $e) {
            DB::rollBack();
            Log::error('Error copying jadwal shift: ' . $e->getMessage());
            return back()->with('error', 'Gagal menyalin jadwal shift.');
        }
    }
}