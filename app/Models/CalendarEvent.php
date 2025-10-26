<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CalendarEvent extends Model
{
    use HasFactory;
    protected $fillable = ['user_id', 'title', 'description', 'event_type', 'event_date', 'related_id', 'color'];

    public function user() { return $this->belongsTo(User::class); }
}

