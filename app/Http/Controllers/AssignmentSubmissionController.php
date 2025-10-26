<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\AssignmentSubmission;
use App\Models\Assignment;

class AssignmentSubmissionController extends Controller
{
    // teacher/admin: list submissions with filter
    public function index(Request $request)
    {
        $q = AssignmentSubmission::with(['assignment','student']);
        if ($request->has('assignment_id')) $q->where('assignment_id', $request->assignment_id);
        if ($request->has('student_id')) $q->where('student_id', $request->student_id);
        if ($request->has('status')) $q->where('status', $request->status);
        return response()->json($q->paginate(20));
    }

    // student submit
    public function submit(Request $request, $assignmentId)
    {
        $assignment = Assignment::findOrFail($assignmentId);
        $data = $request->validate([
            'submission_text' => 'nullable|string',
            'file_url' => 'nullable|url'
        ]);

        $submission = AssignmentSubmission::create([
            'assignment_id' => $assignment->id,
            'student_id' => $request->user()->id,
            'submission_text' => $data['submission_text'] ?? null,
            'file_url' => $data['file_url'] ?? null,
            'submitted_at' => now(),
            'status' => 'submitted'
        ]);

        // notify teacher(s) - dispatch notifications
        // Notification::send(...)

        return response()->json($submission, 201);
    }

    // teacher grade submission
    public function grade(Request $request, $id)
    {
        $submission = AssignmentSubmission::findOrFail($id);
        $data = $request->validate([
            'grade' => 'required|numeric|min:0',
            'feedback' => 'nullable|string',
            'status' => 'required|in:submitted,graded,returned'
        ]);

        $submission->update([
            'grade' => $data['grade'],
            'feedback' => $data['feedback'] ?? null,
            'graded_at' => now(),
            'status' => $data['status']
        ]);

        // create notification to student
        // Notification::create(...)

        return response()->json($submission);
    }

    public function update(Request $request, $id)
    {
        $submission = AssignmentSubmission::findOrFail($id);
        $data = $request->validate([
            'submission_text'=>'nullable|string',
            'file_url'=>'nullable|url',
            'status'=>'nullable|in:submitted,graded,returned'
        ]);
        $submission->update($data);
        return response()->json($submission);
    }
}


