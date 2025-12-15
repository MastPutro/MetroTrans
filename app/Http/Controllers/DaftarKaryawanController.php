<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class DaftarKaryawanController extends Controller
{
    public function index(Request $request)
    {
        // Ambil site dari user yang sedang login
        $userSite = $request->user()->site;

        // Ambil semua karyawan dengan site yang sama
        $employees = User::where('site', $userSite)
            ->select([
                'id',
                'foto',
                'jabatan',
                'name',
                'idcard',
                'whatsapp',
                'updated_at'
            ])
            ->orderBy('name', 'asc')
            ->get()
            ->map(function ($user) {
                return [
                    'id' => $user->id,
                    'foto' => $user->foto 
                        ? Storage::url('profile-photos/' . $user->foto)
                        : null,
                    'jabatan' => $user->jabatan ?? 'Tidak ada jabatan',
                    'name' => $user->name,
                    'idcard' => $user->idcard ?? '-',
                    'whatsapp' => $user->whatsapp ?? '-',
                    'updated_at' => $user->updated_at->toISOString(),
                ];
            });

        return Inertia::render('Karyawan/DaftarKaryawan', [
            'employees' => $employees,
        ]);
    }
}