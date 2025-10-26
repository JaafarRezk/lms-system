<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\LessonProgress;
use App\Models\Student;
use App\Models\Lesson;

class LessonProgressFactory extends Factory
{
    protected $model = LessonProgress::class;

    public function definition(): array
    {
        return [
            'student_id' => Student::factory(), // إنشاء طالب مرتبط
            'lesson_id' => Lesson::factory(),   // إنشاء درس مرتبط
            'completed' => $this->faker->boolean(),
            'completed_at' => $this->faker->optional()->dateTime(),
            'time_spent_minutes' => $this->faker->numberBetween(5, 180),
        ];
    }
}
