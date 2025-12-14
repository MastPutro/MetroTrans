<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class KaryawanController extends Controller
{
    public function GrafikKPIindex()
    {
        return Inertia::render('Karyawan/GrafikKPI'); // Tanpa "/" di depan
    }

    public function Absensiindex()
    {
        return Inertia::render('Karyawan/Absensi'); // Tanpa "/" di depan
    }
    public function Biodataindex()
    {
        return Inertia::render('Karyawan/Biodata'); // Tanpa "/" di depan
    }
    public function DaftarKaryawanindex()
    {
        return Inertia::render('Karyawan/DaftarKaryawan'); // Tanpa "/" di depan
    }
    public function JadwalShiftindex()
    {
        return Inertia::render('Karyawan/JadwalShift'); // Tanpa "/" di depan
    }
    public function LogAktifitasindex()
    {
        return Inertia::render('Karyawan/LogAktifitas'); // Tanpa "/" di depan
    }

}
