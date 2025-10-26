<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\QuizQuestion;

class QuizQuestionController extends Controller
{
    public function index(Request $request)
    {
        $query = QuizQuestion::query();
        foreach(['quiz_id','question_text','question_type','options','correct_answer','points','order_index'] as $field) {
            if ($request->has($field)) {
                $query->where($field, $request->query($field));
            }
        }
        return response()->json($query->get());
    }

    public function update(Request $request, $id)
    {
        $question = QuizQuestion::findOrFail($id);
        $question->update($request->all());
        return response()->json($question);
    }
}
