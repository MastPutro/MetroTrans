<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserManagementController;
use App\Http\Controllers\GeneralController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\KaryawanController;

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
    Route::get('/dashboard', [GeneralController::class, 'index'])->name('dashboard');
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    
    Route::get('/karyawan/grafik-kpi', [KaryawanController::class, 'GrafikKPIindex'])->name('karyawan.grafik-kpi');
    Route::get('/karyawan/absensi', [KaryawanController::class, 'Absensiindex'])->name('karyawan.absensi');
    Route::get('/karyawan/biodata', [KaryawanController::class, 'Biodataindex'])->name('karyawan.biodata');
    Route::get('/karyawan/daftar-karyawan', [KaryawanController::class, 'DaftarKaryawanindex'])->name('karyawan.daftar-karyawan');
    Route::get('/karyawan/jadwal-shift', [KaryawanController::class, 'JadwalShiftindex'])->name('karyawan.jadwal-shift');
    Route::get('/karyawan/log-aktifitas', [KaryawanController::class, 'LogAktifitasindex'])->name('karyawan.log-aktifitas');

    Route::get('/karyawan/create', [UserManagementController::class, 'create'])->name('users.create');
    Route::post('/karyawan/store', [UserManagementController::class, 'store'])->name('users.store');
    Route::get('/karyawan/index', [UserManagementController::class, 'index'])->name('users.index');
    Route::get('/karyawan/{user}/edit', [UserManagementController::class, 'edit'])->name('users.edit');
    Route::put('/karyawan/{user}', [UserManagementController::class, 'update'])->name('users.update');
});


require __DIR__.'/auth.php';
