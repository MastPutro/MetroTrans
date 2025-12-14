<?php

namespace App\Http\Controllers;

use App\Models\Absensi;
use App\Models\User;
use Illuminate\Support\Facades\DB; // Pastikan untuk mengimpor DB facade jika belum ada
use Inertia\Inertia;

class GeneralController extends Controller
{
    public function index()
    {
        // Mengambil data absensi dan menggabungkannya dengan data user
        // berdasarkan kolom 'idcard'
        $absensi = Absensi::query()
            ->leftJoin('users', 'absensis.idcard', '=', 'users.idcard')
            ->select(
                'absensis.*', // Mengambil semua kolom dari tabel absensi
                'users.foto',      // Mengambil kolom 'foto' dari tabel users
                'users.whatsapp as telepon' // Mengambil 'whatsapp' dan menamainya 'telepon'
            )
            ->get();

        return Inertia::render('Dashboard', [
            'absensi' => $absensi,
        ]);
    }
}