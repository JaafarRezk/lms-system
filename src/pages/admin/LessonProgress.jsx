// components/lessons/LessonProgress.jsx
import React from "react";
import { useLessonProgress, useMarkProgress } from "../../hooks/lessonProgressHooks";
import { Button } from "../../components/ui/button";

export default function LessonProgress({ lessonId, studentId = null }) {
  const { data, isLoading, isError } = useLessonProgress({
    lesson_id: lessonId,
    student_id: studentId,
  });

  const markProgressMutation = useMarkProgress();

  // 🔹 أثناء التحميل
  if (isLoading) return <div>Loading progress...</div>;

  // 🔹 في حال وجود خطأ في الجلب
  if (isError) return null;

  // 🔹 إذا لم يكن هناك بيانات أو لا يوجد أي progress
  if (!data || !Array.isArray(data.data) || data.data.length === 0) return null;

  // 🔹 عرض قائمة التقدم
  return (
    <div className="mt-4 p-4 border rounded bg-white shadow">
      <h4 className="font-bold mb-2">Student Progress</h4>
      <ul className="space-y-2">
        {data.data.map((progress) => (
          <li key={progress.id} className="flex justify-between items-center">
            <span>
              {progress.student?.name || "Student"} –{" "}
              {progress.completed ? "✅ Completed" : "⏳ In progress"}
            </span>

            <Button
              size="sm"
              variant="outline"
              onClick={() =>
                markProgressMutation.mutate({
                  lessonId: progress.lesson_id,
                  completed: !progress.completed,
                  time_spent_minutes: progress.time_spent_minutes,
                })
              }
              disabled={markProgressMutation.isPending}
            >
              {markProgressMutation.isPending ? "Updating..." : "Toggle"}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
}
