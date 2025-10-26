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
        Schema::create('messages', function (Blueprint $table) {
            $table->id();

            // 🔹 العلاقات بين المرسل والمستلم
            $table->foreignId('sender_id')->constrained('users')->onDelete('cascade');
            $table->foreignId('receiver_id')->constrained('users')->onDelete('cascade');

            // 🔹 بيانات الرسالة
            $table->string('subject');
            $table->text('content'); // بدل body
            $table->string('attachment_url')->nullable(); // مرفق اختياري
            $table->boolean('is_read')->default(false); // بدل read
            $table->string('thread_id')->nullable(); // لمحادثات متعددة الرسائل
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('messages');
    }
};
