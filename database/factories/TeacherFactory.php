<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Teacher;
use App\Models\User;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Teacher>
 */
class TeacherFactory extends Factory
{
    protected $model = Teacher::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'user_id' => User::factory(), // هذا سيُنشئ User جديد تلقائيًا لكل Teacher
            'full_name' => $this->faker->name(),
            'email' => $this->faker->unique()->safeEmail(),
            'specialization' => $this->faker->jobTitle(),
            'profile_photo' => $this->faker->imageUrl(100, 100, 'people'),
            'bio' => $this->faker->paragraph(),
        ];
    }
}
