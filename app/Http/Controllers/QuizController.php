<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Quiz;

class QuizController extends Controller
{
    // GET /Quiz
    public function index(Request $request)
    {
        $query = Quiz::query();

        // فلترة حسب الحقول الممكنة
        foreach(['course_id','lesson_id','title','description','duration_minutes','passing_score','max_attempts','available_from'] as $field) {
            if ($request->has($field)) {
                $query->where($field, $request->query($field));
            }
        }

        return response()->json($query->get());
    }

    // PUT /Quiz/{id}
    public function update(Request $request, $id)
    {
        $quiz = Quiz::findOrFail($id);
        $quiz->update($request->all());
        return response()->json($quiz);
    }
}
