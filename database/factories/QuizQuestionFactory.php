<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Quiz;

class QuizQuestionFactory extends Factory
{
    protected $model = \App\Models\QuizQuestion::class;

    public function definition()
    {
        return [
            'quiz_id' => Quiz::factory(),
            'question_text' => $this->faker->sentence,
            'question_type' => $this->faker->randomElement(['multiple_choice', 'true_false']),
            'options' => json_encode($this->faker->words(4)),
            'correct_answer' => $this->faker->word,
            'points' => $this->faker->numberBetween(1, 10),
            'order_index' => $this->faker->numberBetween(1, 10),
        ];
    }
}
