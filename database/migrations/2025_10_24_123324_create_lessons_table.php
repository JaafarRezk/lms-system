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
        Schema::create('lessons', function (Blueprint $table) {
            $table->id();

            // 🔹 ربط الدرس مع الكورس
            $table->foreignId('course_id')->constrained('courses')->onDelete('cascade');

            // 🔹 بيانات الدرس
            $table->string('title');
            $table->text('content')->nullable(); // النص/الوصف الكامل للدرس
            $table->enum('type', ['video', 'pdf', 'text', 'quiz']); // نوع الدرس
            $table->string('file_url')->nullable(); // رابط الفيديو أو الـ PDF
            $table->integer('order')->default(1); // ترتيب الدرس داخل الكورس
            $table->string('duration')->nullable(); // مدة الدرس بصيغة نصية "10 min", "1h 20m"

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('lessons');
    }
};


