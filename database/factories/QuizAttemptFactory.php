<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Quiz;
use App\Models\User;

class QuizAttemptFactory extends Factory
{
    protected $model = \App\Models\QuizAttempt::class;

    public function definition()
    {
        return [
            'quiz_id' => Quiz::factory(),
            'student_id' => User::factory(),
            'attempt_number' => $this->faker->numberBetween(1, 3),
            'answers' => json_encode([$this->faker->numberBetween(1, 10) => $this->faker->word]),
            'score' => $this->faker->numberBetween(0, 10),
            'percentage' => $this->faker->numberBetween(0, 100),
            'passed' => $this->faker->boolean,
            'started_at' => $this->faker->dateTimeThisMonth,
            'completed_at' => $this->faker->dateTimeThisMonth,
        ];
    }
}
