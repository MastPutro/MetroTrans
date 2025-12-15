<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class JadwalShift extends Model
{
    use HasFactory;

    protected $fillable = [
        'site',
        'user_id',
        'idcard',
        'nama',
        'bulan',
        'tahun',
        'tanggal',
        'shift',
        'jam_masuk',
        'jam_keluar',
        'keterangan',
    ];

    protected $casts = [
        'tanggal' => 'date',
        'bulan' => 'integer',
        'tahun' => 'integer',
    ];

    /**
     * Relasi ke User
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Scope untuk filter berdasarkan site
     */
    public function scopeBySite($query, $site)
    {
        return $query->where('site', $site);
    }

    /**
     * Scope untuk filter berdasarkan bulan dan tahun
     */
    public function scopeByMonthYear($query, $bulan, $tahun)
    {
        return $query->where('bulan', $bulan)->where('tahun', $tahun);
    }

    /**
     * Get jam kerja berdasarkan shift
     */
    public static function getJamKerja($shift)
    {
        $jamKerja = [
            'pagi' => ['masuk' => '07:00', 'keluar' => '15:00'],
            'sore' => ['masuk' => '15:00', 'keluar' => '23:00'],
            'malam' => ['masuk' => '23:00', 'keluar' => '07:00'],
            'libur' => ['masuk' => null, 'keluar' => null],
        ];

        return $jamKerja[$shift] ?? ['masuk' => null, 'keluar' => null];
    }
}