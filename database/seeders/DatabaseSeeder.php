<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Lesson;
use App\Models\Assignment;
use App\Models\AssignmentSubmission;
use App\Models\Enrollment;
use App\Models\LessonProgress;
use App\Models\Quiz;
use App\Models\QuizQuestion;
use App\Models\QuizAttempt;
use App\Models\Message;
use App\Models\Notification;
use App\Models\User;
use App\Models\Student;
use App\Models\Teacher;

class DatabaseSeeder extends Seeder
{
    public function run()
    {
        // Users, Students, Teachers
        User::factory(10)->create();
        Student::factory(5)->create();
        Teacher::factory(3)->create();

        // Courses with Lessons, Assignments, Quizzes
        Course::factory(5)->create()->each(function ($course) {
            Lesson::factory(3)->create(['course_id' => $course->id])->each(function ($lesson) use ($course) {
                Assignment::factory(2)->create(['course_id' => $course->id, 'lesson_id' => $lesson->id]);
                Quiz::factory(1)->create(['course_id' => $course->id, 'lesson_id' => $lesson->id])->each(function ($quiz) {
                    QuizQuestion::factory(3)->create(['quiz_id' => $quiz->id]);
                    QuizAttempt::factory(2)->create(['quiz_id' => $quiz->id]);
                });
                LessonProgress::factory(3)->create(['lesson_id' => $lesson->id]);
            });

            Enrollment::factory(3)->create(['course_id' => $course->id]);
        });

        AssignmentSubmission::factory(10)->create();
        Message::factory(10)->create();
        Notification::factory(10)->create();
    }
}
