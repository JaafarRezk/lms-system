هذه هي الapis فكيف سيكون التعديل وفقها <?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\{
    AuthController,
    UserController,
    CourseController,
    LessonController,
    AssignmentController,
    AssignmentSubmissionController,
    EnrollmentController,
    LessonProgressController,
    QuizController,
    QuizQuestionController,
    QuizAttemptController,
    MessageController,
    NotificationController,
    ReportController,
    StudentController,
    TeacherController
};

/*
|--------------------------------------------------------------------------
| Public Routes (No Auth)
|--------------------------------------------------------------------------
*/

// ✅ Register + Login
Route::post('auth/register', [AuthController::class, 'register']);
Route::post('auth/login', [AuthController::class, 'login']);

/*
|--------------------------------------------------------------------------
| Protected Routes (JWT Required)
|--------------------------------------------------------------------------
*/
Route::middleware('auth:api')->group(function () {

    // ✅ Auth Management
    Route::post('auth/logout', [AuthController::class, 'logout']);
    Route::post('auth/refresh', [AuthController::class, 'refresh']);
    Route::get('auth/me', [AuthController::class, 'me']);

    /*
    |--------------------------------------------------------------------------
    | Admin-Only Routes
    |--------------------------------------------------------------------------
    */
    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('users', [UserController::class, 'index']);  
        Route::post('users', [UserController::class, 'store']);  
        Route::get('users/{id}', [UserController::class, 'show']);
        Route::put('users/{id}', [UserController::class, 'update']);
        Route::delete('users/{id}', [UserController::class, 'destroy']);
    });

    /*
    |--------------------------------------------------------------------------
    | Courses Management (Admin & Teacher)
    |--------------------------------------------------------------------------
    */
    Route::get('courses', [CourseController::class, 'index']);
    Route::get('courses/{id}', [CourseController::class, 'show']);

    Route::middleware('role:teacher,admin')->group(function () {
        Route::post('courses', [CourseController::class, 'store']);
        Route::put('courses/{id}', [CourseController::class, 'update']);
        Route::delete('courses/{id}', [CourseController::class, 'destroy']);
        Route::post('courses/{id}/reorder-lessons', [CourseController::class, 'reorderLessons']);
    });

    /*
    |--------------------------------------------------------------------------
    | Lessons Management
    |--------------------------------------------------------------------------
    */
    Route::get('lessons', [LessonController::class, 'index']);
    Route::get('lessons/{id}', [LessonController::class, 'show']);

    Route::middleware('role:teacher,admin')->group(function () {
        Route::post('lessons', [LessonController::class, 'store']);
        Route::put('lessons/{id}', [LessonController::class, 'update']);
        Route::delete('lessons/{id}', [LessonController::class, 'destroy']);
    });

    /*
    |--------------------------------------------------------------------------
    | Assignments & Submissions
    |--------------------------------------------------------------------------
    */
    Route::get('assignments', [AssignmentController::class, 'index']);
    Route::get('assignments/{id}', [AssignmentController::class, 'show']);

    Route::middleware('role:teacher,admin')->group(function () {
        Route::post('assignments', [AssignmentController::class, 'store']);
        Route::put('assignments/{id}', [AssignmentController::class, 'update']);
        Route::delete('assignments/{id}', [AssignmentController::class, 'destroy']);
    });

    // 🧑‍🎓 Student submits assignment
    Route::middleware('role:student')->post('assignments/{id}/submit', [AssignmentSubmissionController::class, 'submit']);

    // 🧑‍🏫 Teacher/Admin review submissions
    Route::middleware('role:teacher,admin')->group(function () {
        Route::get('assignment-submissions', [AssignmentSubmissionController::class, 'index']);
        Route::put('assignment-submissions/{id}/grade', [AssignmentSubmissionController::class, 'grade']);
        Route::put('assignment-submissions/{id}', [AssignmentSubmissionController::class, 'update']);
    });

    /*
    |--------------------------------------------------------------------------
    | Enrollments
    |--------------------------------------------------------------------------
    */
    Route::get('enrollments', [EnrollmentController::class, 'index']);
    Route::middleware('role:student')->post('courses/{id}/enroll', [EnrollmentController::class, 'enroll']);
    Route::middleware('role:teacher,admin')->group(function () {
        Route::put('enrollments/{id}', [EnrollmentController::class, 'update']);
        Route::delete('enrollments/{id}', [EnrollmentController::class, 'destroy']);
    });

    /*
    |--------------------------------------------------------------------------
    | Lesson Progress
    |--------------------------------------------------------------------------
    */
    Route::get('lesson-progress', [LessonProgressController::class, 'index']);
    Route::middleware('role:student')->post('lessons/{id}/progress', [LessonProgressController::class, 'markProgress']);
    Route::middleware('role:teacher,admin')->put('lesson-progress/{id}', [LessonProgressController::class, 'update']);

    /*
    |--------------------------------------------------------------------------
    | Quizzes
    |--------------------------------------------------------------------------
    */
    Route::apiResource('quizzes', QuizController::class);
    Route::apiResource('quiz-questions', QuizQuestionController::class);
    Route::apiResource('quiz-attempts', QuizAttemptController::class);

    /*
    |--------------------------------------------------------------------------
    | Messaging & Notifications
    |--------------------------------------------------------------------------
    */
    Route::get('messages', [MessageController::class, 'index']);
    Route::post('messages', [MessageController::class, 'store']);
    Route::get('messages/{id}', [MessageController::class, 'show']);
    Route::put('messages/{id}', [MessageController::class, 'update']);
    Route::delete('messages/{id}', [MessageController::class, 'destroy']);

    Route::get('notifications', [NotificationController::class, 'index']);
    Route::put('notifications/{id}/read', [NotificationController::class, 'markRead']);
    Route::delete('notifications/{id}', [NotificationController::class, 'destroy']);

    
Route::apiResource('students', StudentController::class);
Route::apiResource('teachers', TeacherController::class);

    /*
    |--------------------------------------------------------------------------
    | Reports (Admin / Teacher)
    |--------------------------------------------------------------------------
    */
    Route::middleware('role:admin,teacher')->prefix('reports')->group(function () {
        Route::get('course/{id}/performance', [ReportController::class, 'coursePerformance']);
        Route::get('student/{id}/performance', [ReportController::class, 'studentPerformance']);
        Route::get('export/course/{id}/csv', [ReportController::class, 'exportCourseCsv']);
        Route::get('export/course/{id}/pdf', [ReportController::class, 'exportCoursePdf']);
    });
});

