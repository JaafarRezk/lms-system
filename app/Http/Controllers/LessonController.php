<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Lesson;

class LessonController extends Controller
{
    public function index(Request $request)
    {
        $q = Lesson::with('course');

        if ($request->has('course_id')) $q->where('course_id',$request->course_id);
        if ($request->has('type')) $q->where('type',$request->type);
        if ($request->has('title')) $q->where('title','like','%'.$request->title.'%');

        return response()->json($q->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'course_id'=>'required|exists:courses,id',
            'title'=>'required|string',
            'content'=>'nullable|string',
            'type'=>'required|in:video,pdf,text,quiz',
            'file_url'=>'nullable|url',
            'order'=>'nullable|integer',
            'duration'=>'nullable|string'
        ]);
        $lesson = Lesson::create($data);
        return response()->json($lesson, 201);
    }

    public function update(Request $request, $id)
    {
        $lesson = Lesson::findOrFail($id);
        $data = $request->validate([
            'title'=>'sometimes|string',
            'content'=>'nullable|string',
            'type'=>'nullable|in:video,pdf,text,quiz',
            'file_url'=>'nullable|url',
            'order'=>'nullable|integer',
            'duration'=>'nullable|string'
        ]);
        $lesson->update($data);
        return response()->json($lesson);
    }

    public function destroy($id)
    {
        Lesson::findOrFail($id)->delete();
        return response()->json(['message'=>'Lesson deleted']);
    }
}
