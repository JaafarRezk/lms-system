<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\LessonProgress;

class LessonProgressController extends Controller
{
    public function index(Request $request)
    {
        $q = LessonProgress::with('lesson','student');
        if ($request->has('student_id')) $q->where('student_id',$request->student_id);
        if ($request->has('lesson_id')) $q->where('lesson_id',$request->lesson_id);
        return response()->json($q->paginate(25));
    }

    public function markProgress(Request $request, $lessonId)
    {
        $data = $request->validate([
            'completed' => 'required|boolean',
            'time_spent_minutes' => 'nullable|integer|min:0'
        ]);

        $progress = LessonProgress::updateOrCreate(
            ['student_id' => $request->user()->id, 'lesson_id' => $lessonId],
            ['completed' => $data['completed'], 'time_spent_minutes' => $data['time_spent_minutes'] ?? 0,
             'completed_at' => $data['completed'] ? now() : null]
        );

        return response()->json($progress);
    }

    public function update(Request $request, $id)
    {
        $p = LessonProgress::findOrFail($id);
        $data = $request->validate([
            'completed'=>'nullable|boolean',
            'time_spent_minutes'=>'nullable|integer|min:0'
        ]);
        $p->update($data);
        return response()->json($p);
    }
}
