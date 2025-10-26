<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LessonProgress extends Model
{
    use HasFactory;
    protected $fillable = ['student_id', 'lesson_id', 'completed', 'completed_at', 'time_spent_minutes'];

    public function student() { return $this->belongsTo(User::class, 'student_id'); }
    public function lesson() { return $this->belongsTo(Lesson::class); }
}


