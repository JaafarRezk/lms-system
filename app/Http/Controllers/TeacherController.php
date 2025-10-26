<?php

namespace App\Http\Controllers;

use App\Models\Teacher;
use Illuminate\Http\Request;

class TeacherController extends Controller
{
    public function index()
    {
        $teachers = Teacher::all();
        return response()->json(['data' => $teachers]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'full_name' => 'required|string|max:255',
            'email' => 'required|email|unique:teachers,email',
            'specialization' => 'nullable|string|max:255',
            'profile_photo' => 'nullable|string',
            'bio' => 'nullable|string',
        ]);

        $teacher = Teacher::create($validated);
        return response()->json(['data' => $teacher], 201);
    }

    public function show(Teacher $teacher)
    {
        return response()->json(['data' => $teacher]);
    }

    public function update(Request $request, Teacher $teacher)
    {
        $validated = $request->validate([
            'user_id' => 'sometimes|required|exists:users,id',
            'full_name' => 'sometimes|required|string|max:255',
            'email' => 'sometimes|required|email|unique:teachers,email,' . $teacher->id,
            'specialization' => 'nullable|string|max:255',
            'profile_photo' => 'nullable|string',
            'bio' => 'nullable|string',
        ]);

        $teacher->update($validated);
        return response()->json(['data' => $teacher]);
    }

    public function destroy(Teacher $teacher)
    {
        $teacher->delete();
        return response()->json(['message' => 'Teacher deleted successfully']);
    }
}
