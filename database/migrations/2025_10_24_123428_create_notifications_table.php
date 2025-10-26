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
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();

            // 🔹 المستخدم الذي يستقبل الإشعار
            $table->foreignId('user_id')->constrained('users')->onDelete('cascade');

            // 🔹 تفاصيل الإشعار
            $table->string('title');
            $table->text('message');

            // 🔹 نوع الإشعار
            $table->enum('type', [
                'assignment',
                'grade',
                'message',
                'enrollment',
                'general'
            ])->default('general');

            // 🔹 حالة القراءة
            $table->boolean('is_read')->default(false);

            // 🔹 رابط اختياري للمحتوى ذي الصلة
            $table->string('link_url')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
