<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Facades\Hash;
use Tymon\JWTAuth\Contracts\JWTSubject; // ✅ أضف هذا
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements MustVerifyEmail, JWTSubject // ✅ أضف JWTSubject هنا
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = ['name', 'email', 'password', 'role'];
    protected $hidden = ['password', 'remember_token'];
    protected $casts = ['email_verified_at' => 'datetime'];

    // 🔗 العلاقات
    public function teacher() { return $this->hasOne(Teacher::class); }
    public function notifications() { return $this->hasMany(Notification::class); }
    public function calendarEvents() { return $this->hasMany(CalendarEvent::class); }
    public function sentMessages() { return $this->hasMany(Message::class, 'sender_id'); }
    public function receivedMessages() { return $this->hasMany(Message::class, 'receiver_id'); }
    public function lessonProgress() { return $this->hasMany(LessonProgress::class, 'student_id'); }
    public function quizAttempts() { return $this->hasMany(QuizAttempt::class, 'student_id'); }
    public function assignmentSubmissions() { return $this->hasMany(AssignmentSubmission::class, 'student_id'); }

    // --- JWT Methods ---
    public function getJWTIdentifier()
    {
        return $this->getKey(); // ✅ ترجع المفتاح الأساسي للمستخدم
    }

    public function getJWTCustomClaims()
    {
        return ['role' => $this->role]; // ✅ معلومات إضافية داخل التوكن
    }

    // --- Role helpers ---
    public function isAdmin() { return $this->role === 'admin'; }
    public function isTeacher() { return $this->role === 'teacher'; }
    public function isStudent() { return $this->role === 'student'; }

    // --- Password Mutator ---
    public function setPasswordAttribute($value)
    {
        $this->attributes['password'] = Hash::make($value);
    }
}
