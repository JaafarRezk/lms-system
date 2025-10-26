<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\AssignmentSubmission;
use App\Models\Assignment;
use App\Models\Student;

class AssignmentSubmissionFactory extends Factory
{
    protected $model = AssignmentSubmission::class;

    public function definition(): array
    {
        return [
            'assignment_id' => Assignment::factory(),
            'student_id' => Student::factory(),
            'submission_text' => $this->faker->paragraph(),
            'file_url' => $this->faker->optional()->url(),
            'submitted_at' => $this->faker->dateTime(),
            'grade' => $this->faker->numberBetween(0, 100),
            'feedback' => $this->faker->optional()->sentence(),
            'graded_at' => $this->faker->optional()->dateTime(),
            'status' => $this->faker->randomElement(['submitted', 'graded', 'returned']), // ⚠️ يجب أن يكون ضمن enum
        ];
    }
}
