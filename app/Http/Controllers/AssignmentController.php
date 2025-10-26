<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Assignment;

class AssignmentController extends Controller
{
    public function index(Request $request)
    {
        $q = Assignment::with('course','lesson');
        if ($request->has('course_id')) $q->where('course_id',$request->course_id);
        if ($request->has('lesson_id')) $q->where('lesson_id',$request->lesson_id);
        return response()->json($q->paginate(20));
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'course_id'=>'required|exists:courses,id',
            'lesson_id'=>'nullable|exists:lessons,id',
            'title'=>'required|string',
            'description'=>'nullable|string',
            'due_date'=>'required|date',
            'max_grade'=>'nullable|numeric',
            'attachment_url'=>'nullable|url'
        ]);
        $assignment = Assignment::create($data);
        return response()->json($assignment, 201);
    }

    public function update(Request $request, $id)
    {
        $assignment = Assignment::findOrFail($id);
        $data = $request->validate([
            'title'=>'sometimes|string',
            'description'=>'nullable|string',
            'due_date'=>'sometimes|date',
            'max_grade'=>'nullable|numeric',
            'attachment_url'=>'nullable|url'
        ]);
        $assignment->update($data);
        return response()->json($assignment);
    }

    public function destroy($id)
    {
        Assignment::findOrFail($id)->delete();
        return response()->json(['message'=>'Assignment deleted']);
    }
}


