<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class QuizAttempt extends Model
{
    use HasFactory;
    protected $fillable = ['quiz_id', 'student_id', 'attempt_number', 'answers', 'score', 'percentage', 'passed', 'started_at', 'completed_at'];

    protected $casts = ['answers' => 'array'];

    public function quiz() { return $this->belongsTo(Quiz::class); }
    public function student() { return $this->belongsTo(User::class, 'student_id'); }
}


