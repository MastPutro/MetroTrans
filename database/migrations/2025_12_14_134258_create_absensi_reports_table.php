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
        Schema::create('absensi_reports', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('absensi_id')->nullable();
            $table->string('site')->nullable();
            $table->string('idcard', 50)->index();
            $table->string('nama', 255);
            $table->string('jabatan', 100);
            $table->string('telepon', 20);
            $table->string('latitude_masuk')->nullable();
            $table->string('longitude_masuk')->nullable();
            $table->dateTime('waktu_masuk');
            $table->date('tanggal_masuk')->index();
            $table->dateTime('waktu_keluar');
            $table->date('tanggal_keluar');
            $table->string('lama_kerja', 100);
            $table->integer('lama_kerja_menit')->default(0);
            $table->enum('status_kehadiran', ['hadir', 'terlambat', 'pulang_awal'])->default('hadir');
            $table->string('detail_shift', 50)->nullable();
            $table->text('keterangan')->nullable();
            $table->text('foto')->nullable();
            $table->timestamps();

            // Foreign key
            $table->foreign('absensi_id')->references('id')->on('absensis')->onDelete('set null');
            
            // Index untuk query yang sering digunakan
            $table->index(['tanggal_masuk', 'idcard']);
            $table->index('status_kehadiran');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('absensi_reports');
    }
};