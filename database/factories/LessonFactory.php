<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Course;

class LessonFactory extends Factory
{
    protected $model = \App\Models\Lesson::class;

    public function definition()
    {
        return [
            'course_id' => Course::factory(),
            'title' => $this->faker->sentence(3),
            'content' => $this->faker->paragraph,
            'type' => $this->faker->randomElement(['video', 'pdf', 'text', 'quiz']),
            'file_url' => $this->faker->url,
            'order' => $this->faker->numberBetween(1, 10),
            'duration' => $this->faker->numberBetween(5, 120),
        ];
    }
}
