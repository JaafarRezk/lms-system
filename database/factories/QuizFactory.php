<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Course;
use App\Models\Lesson;

class QuizFactory extends Factory
{
    protected $model = \App\Models\Quiz::class;

    public function definition()
    {
        return [
            'course_id' => Course::factory(),
            'lesson_id' => Lesson::factory(),
            'title' => $this->faker->sentence(3),
            'description' => $this->faker->paragraph,
            'duration_minutes' => $this->faker->numberBetween(10, 60),
            'passing_score' => $this->faker->numberBetween(50, 100),
            'max_attempts' => $this->faker->numberBetween(1, 5),
            'available_from' => $this->faker->dateTimeBetween('now', '+1 month'),
        ];
    }
}
