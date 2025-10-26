<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Course extends Model
{
    use HasFactory;

    protected $fillable = ['teacher_id', 'title', 'description', 'cover_url', 'category', 'duration', 'status'];

    public function teacher() { return $this->belongsTo(Teacher::class); }
    public function lessons() { return $this->hasMany(Lesson::class); }
    public function assignments() { return $this->hasMany(Assignment::class); }
    public function quizzes() { return $this->hasMany(Quiz::class); }
    public function enrollments() { return $this->hasMany(Enrollment::class); }
    public function students()
    {
        return $this->belongsToMany(Student::class, 'enrollments')
                    ->withPivot('progress', 'status', 'enrolled_at', 'completed_at')
                    ->withTimestamps();
    }
}
