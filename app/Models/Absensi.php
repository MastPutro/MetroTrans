<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Absensi extends Model
{
    //
    protected $table = 'absensis';
    protected $fillable = [
        'site',
        'idcard',
        'nama',
        'jabatan',
        'latitude',
        'longitude',
        'waktu_masuk',
        'tanggal_masuk',
        'waktu_keluar',
        'tanggal_keluar',
        'status',
        'keterangan',
        'lama_kerja',
        'detail_shift',
        'telepon',
        'foto',
    ];
    protected $casts = [
        'waktu_masuk' => 'datetime',
        'waktu_keluar' => 'datetime',
        'tanggal_masuk' => 'date',
        'tanggal_keluar' => 'date',
    ];
}
