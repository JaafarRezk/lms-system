<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Teacher;

class CourseFactory extends Factory
{
    protected $model = \App\Models\Course::class;

    public function definition(): array
    {
        return [
            'teacher_id' => Teacher::factory(),
            'title' => $this->faker->sentence(),
            'description' => $this->faker->paragraph(),
            'cover_url' => $this->faker->imageUrl(640, 480, 'education'),
            'category' => $this->faker->word(),
            'duration' => $this->faker->numberBetween(1, 20),
            // ✅ تأكد أن القيم متوافقة مع enum في جدول courses
            'status' => $this->faker->randomElement(['draft', 'published', 'archived']),
        ];
    }
}
