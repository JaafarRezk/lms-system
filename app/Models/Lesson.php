<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Lesson extends Model
{
    use HasFactory;
    protected $fillable = ['course_id', 'title', 'content', 'type', 'file_url', 'order', 'duration'];

    public function course() { return $this->belongsTo(Course::class); }
    public function assignments() { return $this->hasMany(Assignment::class); }
    public function quizzes() { return $this->hasMany(Quiz::class); }
    public function progress() { return $this->hasMany(LessonProgress::class); }
}


