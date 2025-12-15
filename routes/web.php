<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserManagementController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\KaryawanController;
use App\Http\Controllers\AbsensiController;
use App\Http\Controllers\JadwalShiftController;
use App\Http\Controllers\DaftarKaryawanController;
use App\Http\Controllers\DigitalController;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard');
// })->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [AbsensiController::class, 'index'])->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::post('/profile', [ProfileController::class, 'update'])->name('profile.update'); // POST, bukan PATCH!
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    
    Route::get('/karyawan/grafik-kpi', [KaryawanController::class, 'GrafikKPIindex'])->name('karyawan.grafik-kpi');
    // Route::get('/karyawan/absensi', [KaryawanController::class, 'Absensiindex'])->name('karyawan.absensi');
    // Route::get('/karyawan/daftar-karyawan', [KaryawanController::class, 'DaftarKaryawanindex'])->name('karyawan.daftar-karyawan');
    // Route::get('/karyawan/jadwal-shift', [KaryawanController::class, 'JadwalShiftindex'])->name('karyawan.jadwal-shift');
    Route::get('/karyawan/log-aktifitas', [KaryawanController::class, 'LogAktifitasindex'])->name('karyawan.log-aktifitas');

    Route::get('/karyawan/create', [UserManagementController::class, 'create'])->name('users.create');
    Route::post('/karyawan/store', [UserManagementController::class, 'store'])->name('users.store');
    Route::get('/karyawan/index', [UserManagementController::class, 'index'])->name('users.index');
    Route::get('/karyawan/{user}/edit', [UserManagementController::class, 'edit'])->name('users.edit');
    Route::put('/karyawan/{user}', [UserManagementController::class, 'update'])->name('users.update');

    Route::get('/absensi', [AbsensiController::class, 'index'])->name('karyawan.absensi');
    Route::post('/absensi/check-in', [AbsensiController::class, 'checkIn'])->name('absensi.check-in');
    Route::post('/absensi/check-out', [AbsensiController::class, 'checkOut'])->name('absensi.check-out');
    // Generate Laporan
    Route::get('/report', [AbsensiController::class, 'generateReport'])->name('absensi.report');
    Route::get('/report/user', [AbsensiController::class, 'getUserReport'])->name('absensi.report.user');

    Route::get('/daftar-karyawan', [DaftarKaryawanController::class, 'index'])
        ->name('daftar-karyawan');
    Route::get('metering/pemancar-digital', [DigitalController::class, 'index'])->name('pemancardigital');
});

// Routes untuk Jadwal Shift (harus login dan memiliki permission)
Route::middleware(['auth'])->prefix('jadwal-shift')->group(function () {
    // Tampilkan halaman jadwal shift
    Route::get('/jadwal', [JadwalShiftController::class, 'index'])->name('jadwal-shift.index');
    
    // Simpan/update jadwal shift
    Route::post('/jadwal/store', [JadwalShiftController::class, 'store'])->name('jadwal-shift.store');
    
    // Ambil jadwal shift berdasarkan bulan dan tahun
    Route::get('/jadwal/by-month', [JadwalShiftController::class, 'getByMonth'])->name('jadwal-shift.by-month');
    
    // Hapus jadwal shift untuk satu bulan
    Route::delete('/jadwal/delete-month', [JadwalShiftController::class, 'deleteMonth'])->name('jadwal-shift.delete-month');
    
    // Copy jadwal shift dari bulan lain
    Route::post('/jadwal/copy-month', [JadwalShiftController::class, 'copyMonth'])->name('jadwal-shift.copy-month');
});


require __DIR__.'/auth.php';
