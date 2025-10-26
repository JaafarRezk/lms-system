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
        Schema::create('assignments', function (Blueprint $table) {
            $table->id();

            // 🔹 العلاقات
            $table->foreignId('course_id')->constrained('courses')->onDelete('cascade');
            $table->foreignId('lesson_id')->nullable()->constrained('lessons')->onDelete('cascade');

            // 🔹 بيانات الواجب
            $table->string('title');
            $table->text('description')->nullable();
            $table->dateTime('due_date');

            // 🔹 الحقول الجديدة والمعدلة
            $table->decimal('max_grade', 5, 2)->default(100);
            $table->string('attachment_url')->nullable(); // رابط مرفق للواجب (PDF، صور، الخ)

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('assignments');
    }
};
