<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;
use Illuminate\Support\Facades\Storage;

class CourseController extends Controller
{
    public function index(Request $request)
    {
        $q = Course::withCount('enrollments')->with('teacher');

        if ($title = $request->query('title')) {
            $q->where('title', 'like', "%$title%");
        }

        if ($teacher = $request->query('teacher')) {
            $q->whereHas('teacher', function ($q2) use ($teacher) {
                $q2->where('full_name', 'like', "%$teacher%")
                    ->orWhere('email', 'like', "%$teacher%");
            });
        }

        if ($status = $request->query('status')) {
            $q->where('status', $status);
        }

        $courses = $q->paginate(15);

        $courses->getCollection()->transform(function ($course) {
            $course->cover_url = $course->cover_url
                ? asset('storage/' . $course->cover_url)
                : null;
            return $course;
        });

        return response()->json($courses);
    }

    public function show($id)
    {
        $course = Course::with(['lessons', 'quizzes', 'assignments', 'enrollments.student'])->findOrFail($id);

        $course->cover_url = $course->cover_url
            ? asset('storage/' . $course->cover_url)
            : null;

        return response()->json($course);
    }

    public function store(Request $request)
    {
        // 🔒 تحقق من أن المستخدم الحالي هو المدرس (مستخرج من الـ token)
        $teacher = $request->user();

        if (!$teacher) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        // 🟢 التحقق من باقي البيانات فقط (بدون teacher_id)
        $data = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'cover' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'category' => 'nullable|string|max:255',
            'duration' => 'nullable|string|max:255',
            'status' => 'nullable|in:draft,published,archived'
        ]);

        // 🟢 أضف teacher_id من المستخدم الحالي
        $data['teacher_id'] = $teacher->id;

        // 🟢 حفظ الصورة (إن وُجدت)
        if ($request->hasFile('cover')) {
            $path = $request->file('cover')->store('courses', 'public');
            $data['cover_url'] = $path;
        }

        // 🟢 إنشاء الكورس
        $course = Course::create($data);

        // 🟢 إضافة الرابط الكامل للصورة
        $course->cover_url = $course->cover_url ? asset('storage/' . $course->cover_url) : null;

        return response()->json([
            'message' => 'Course created successfully',
            'course' => $course
        ], 201);
    }

    public function update(Request $request, $id)
    {
        $course = Course::findOrFail($id);

        // 🔒 تحقق أن المدرس الذي يريد التعديل هو نفس صاحب الكورس
        $teacher = $request->user();
        if (!$teacher || $course->teacher_id !== $teacher->id) {
            return response()->json(['error' => 'Unauthorized'], 403);
        }

        // 🟢 التحقق من باقي الحقول
        $data = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string',
            'cover' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'category' => 'nullable|string|max:255',
            'duration' => 'nullable|string|max:255',
            'status' => 'nullable|in:draft,published,archived'
        ]);

        // 🟢 معالجة رفع صورة جديدة
        if ($request->hasFile('cover')) {
            $oldPath = $course->cover_url ? str_replace('storage/', '', $course->cover_url) : null;

            if ($oldPath && Storage::disk('public')->exists($oldPath)) {
                Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('cover')->store('courses', 'public');
            $data['cover_url'] = $path;
        }

        $course->update($data);
        $course->refresh();

        $course->cover_url = $course->cover_url ? asset('storage/' . $course->cover_url) : null;

        return response()->json([
            'message' => 'Course updated successfully',
            'course' => $course
        ]);
    }


    public function destroy($id)
    {
        $course = Course::findOrFail($id);

        if ($course->cover_url && Storage::disk('public')->exists($course->cover_url)) {
            Storage::disk('public')->delete($course->cover_url);
        }

        $course->delete();

        return response()->json(['message' => 'Course deleted']);
    }
}


