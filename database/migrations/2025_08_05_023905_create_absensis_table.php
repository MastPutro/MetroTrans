<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('absensis', function (Blueprint $table) {
            $table->id();
            $table->string('site');
            $table->string('idcard');
            $table->string('nama');
            $table->string('jabatan');
            $table->string('latitude');
            $table->string('longitude');
            $table->dateTime('waktu_masuk');
            $table->date('tanggal_masuk');
            $table->dateTime('waktu_keluar')->nullable(); // Nullable for cases where
            $table->date('tanggal_keluar')->nullable(); // Nullable for cases where
            $table->string('status'); // e.g., 'hadir', 'tidak hadir', 'izin'
            $table->string('keterangan')->nullable(); // Optional field for
            $table->string('lama_kerja')->nullable(); // Optional field for duration of work
            $table->string('detail_shift')->nullable(); // Optional field for shift details
            $table->string('telepon')->nullable();
            $table->string('foto')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('absensis');
    }
};
