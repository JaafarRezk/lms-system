<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Enrollment;
use App\Models\Course;
use App\Models\Student;

class EnrollmentController extends Controller
{
    public function index(Request $request)
    {
        $q = Enrollment::with(['student','course']);
        if ($request->has('student_id')) $q->where('student_id',$request->student_id);
        if ($request->has('course_id')) $q->where('course_id',$request->course_id);
        return response()->json($q->paginate(25));
    }

    public function enroll(Request $request, $courseId)
    {
        $course = Course::findOrFail($courseId);

        $data = $request->validate([
            'student_id' => 'required|exists:students,id'
        ]);

        $enrollment = Enrollment::create([
            'student_id' => $data['student_id'],
            'course_id' => $course->id,
            'progress' => 0,
            'status' => 'active',
            'enrolled_at' => now()
        ]);

        return response()->json($enrollment, 201);
    }

    public function update(Request $request, $id)
    {
        $en = Enrollment::findOrFail($id);
        $data = $request->validate([
            'progress'=>'nullable|numeric|min:0|max:100',
            'status'=>'nullable|in:active,completed,dropped',
            'completed_at'=>'nullable|date'
        ]);
        $en->update($data);
        return response()->json($en);
    }

    public function destroy($id)
    {
        Enrollment::findOrFail($id)->delete();
        return response()->json(['message'=>'Enrollment removed']);
    }
}


