<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\User;

class MessageFactory extends Factory
{
    protected $model = \App\Models\Message::class;

    public function definition()
    {
        return [
            'sender_id' => User::factory(),
            'receiver_id' => User::factory(),
            'subject' => $this->faker->sentence,
            'content' => $this->faker->paragraph,
            'attachment_url' => $this->faker->optional()->url,
            'is_read' => $this->faker->boolean,
            'thread_id' => $this->faker->optional()->numberBetween(1, 10),
        ];
    }
}
