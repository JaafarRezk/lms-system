<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\QuizAttempt;

class QuizAttemptController extends Controller
{
    public function index(Request $request)
    {
        $query = QuizAttempt::query();
        foreach(['quiz_id','student_id','attempt_number','answers','score','percentage','passed','started_at','completed_at'] as $field) {
            if ($request->has($field)) {
                $query->where($field, $request->query($field));
            }
        }
        return response()->json($query->get());
    }

    public function update(Request $request, $id)
    {
        $attempt = QuizAttempt::findOrFail($id);
        $attempt->update($request->all());
        return response()->json($attempt);
    }
}
