<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use App\Models\Absensi;

class AbsensiReport extends Model
{
    use HasFactory;

    protected $table = 'absensi_reports';

    protected $fillable = [
        'absensi_id',
        'site',
        'idcard',
        'nama',
        'jabatan',
        'telepon',
        'latitude_masuk',
        'longitude_masuk',
        'waktu_masuk',
        'tanggal_masuk',
        'waktu_keluar',
        'tanggal_keluar',
        'lama_kerja',
        'lama_kerja_menit',
        'status_kehadiran',
        'detail_shift',
        'keterangan',
        'foto',
    ];

    protected $casts = [
        'waktu_masuk' => 'datetime',
        'waktu_keluar' => 'datetime',
        'tanggal_masuk' => 'date',
        'tanggal_keluar' => 'date',
        'lama_kerja_menit' => 'integer',
    ];

    /**
     * Relasi ke model Absensi
     */
    public function absensi()
    {
        return $this->belongsTo(Absensi::class, 'id');
    }
}