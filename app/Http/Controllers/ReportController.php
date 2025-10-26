<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Course;
use Illuminate\Support\Facades\DB;
use Symfony\Component\HttpFoundation\StreamedResponse;

class ReportController extends Controller
{
    // مثال: أداء الكورس (ملخص درجات، تقدم الطلاب)
    public function coursePerformance($id, Request $request)
    {
        $course = Course::with(['enrollments.student','assignments'])->findOrFail($id);

        $students = $course->enrollments->map(function($en) {
            $avgGrade = $en->student->assignmentSubmissions()->whereHas('assignment', function($q) use ($en) {
                $q->where('course_id', $en->course_id);
            })->avg('grade');
            return [
                'student_id' => $en->student_id,
                'student_name' => $en->student->name,
                'progress' => $en->progress,
                'avg_grade' => round($avgGrade ?? 0,2)
            ];
        });

        return response()->json([
            'course' => $course->title,
            'students' => $students
        ]);
    }

    // CSV export
    public function exportCourseCsv($id)
    {
        $course = Course::with(['enrollments.student'])->findOrFail($id);
        $filename = 'course_' . $course->id . '_report.csv';

        $response = new StreamedResponse(function() use ($course) {
            $handle = fopen('php://output','w');
            fputcsv($handle, ['student_id','student_name','progress','avg_grade']);
            foreach($course->enrollments as $en) {
                $avg = $en->student->assignmentSubmissions()->whereHas('assignment', function($q) use ($course) {
                    $q->where('course_id', $course->id);
                })->avg('grade');
                fputcsv($handle, [$en->student_id, $en->student->name, $en->progress, round($avg ?? 0,2)]);
            }
            fclose($handle);
        });

        $response->headers->set('Content-Type','text/csv');
        $response->headers->set('Content-Disposition','attachment; filename="'.$filename.'"');
        return $response;
    }

    // PDF export (requires dompdf or similar) — here return a simple HTML for clarity
    public function exportCoursePdf($id)
    {
        $course = Course::with(['enrollments.student'])->findOrFail($id);
        $html = view('reports.course_pdf', compact('course'))->render(); // create blade at resources/views/reports/course_pdf.blade.php
        $pdf = PDF::loadHTML($html); // using barryvdh/laravel-dompdf
        return $pdf->download('course_'.$course->id.'_report.pdf');
    }
}
