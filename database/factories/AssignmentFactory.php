<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Course;
use App\Models\Lesson;

class AssignmentFactory extends Factory
{
    protected $model = \App\Models\Assignment::class;

    public function definition()
    {
        return [
            'course_id' => Course::factory(),
            'lesson_id' => Lesson::factory(),
            'title' => $this->faker->sentence(3),
            'description' => $this->faker->paragraph,
            'due_date' => $this->faker->dateTimeBetween('now', '+1 month'),
            'max_grade' => $this->faker->numberBetween(10, 100),
            'attachment_url' => $this->faker->optional()->url,
        ];
    }
}
