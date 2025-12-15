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
        Schema::create('jadwal_shifts', function (Blueprint $table) {
            $table->id();
            $table->string('site', 100)->index();
            $table->unsignedBigInteger('user_id');
            $table->string('idcard', 50)->index();
            $table->string('nama', 255);
            $table->integer('bulan'); // 1-12
            $table->integer('tahun'); // 2024, 2025, dst
            $table->date('tanggal'); // Tanggal spesifik
            $table->enum('shift', ['pagi', 'sore', 'malam', 'libur'])->default('pagi');
            $table->time('jam_masuk')->nullable();
            $table->time('jam_keluar')->nullable();
            $table->text('keterangan')->nullable();
            $table->timestamps();

            // Foreign key
            $table->foreign('user_id')->references('id')->on('users')->onDelete('cascade');

            // Index untuk query yang sering digunakan
            $table->index(['site', 'bulan', 'tahun']);
            $table->index(['user_id', 'tanggal']);
            $table->unique(['user_id', 'tanggal']); // Satu user hanya bisa punya 1 shift per tanggal
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('jadwal_shifts');
    }
};