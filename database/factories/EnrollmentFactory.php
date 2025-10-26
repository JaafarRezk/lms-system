<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Student;
use App\Models\Course;

class EnrollmentFactory extends Factory
{
    protected $model = \App\Models\Enrollment::class;

    public function definition()
    {
        return [
            'student_id' => Student::factory(),
            'course_id' => Course::factory(),
            'progress' => $this->faker->numberBetween(0, 100),
            'status' => $this->faker->randomElement(['active', 'completed', 'dropped']),
            'enrolled_at' => $this->faker->dateTimeThisMonth,
            'completed_at' => $this->faker->optional()->dateTimeThisMonth,
        ];
    }
}
