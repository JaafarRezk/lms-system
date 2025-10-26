import React, { useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import CourseSelect from "../../components/courses/CourseSelect";
import LessonsList from "./LessonsList";
import LessonDialog from "./LessonDialog";
import DeleteDialog from "./DeleteDialog";
import LessonProgress from "./LessonProgress";
import { useCourses } from "../../hooks/useCourses";
import {
  useLessons,
  useCreateLesson,
  useUpdateLesson,
  useDeleteLesson,
} from "../../hooks/useLessons";

export default function Lessons({ user }) {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingLesson, setEditingLesson] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [lessonToDelete, setLessonToDelete] = useState(null);
  const [fileUrl, setFileUrl] = useState("");
  const [uploading, setUploading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const queryClient = useQueryClient();

  // 🟢 جلب الكورسات
  const { data: coursesResponse } = useCourses();
  const courses = coursesResponse?.data || [];
  const myCourses = courses.filter((c) => c.teacher_id === user?.id);

  // 🟢 جلب الدروس
  const {
    data: lessonsResponse,
    isLoading: lessonsLoading,
  } = useLessons(selectedCourse, currentPage);
  const lessons = lessonsResponse?.data || [];
  const totalPages = lessonsResponse?.last_page || 1;

  // 🟢 Mutations مع onSuccess
  const createLessonMutation = useCreateLesson({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessons", selectedCourse] });
      setDialogOpen(false);
      setEditingLesson(null);
      setFileUrl("");
    },
  });

  const updateLessonMutation = useUpdateLesson({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessons", selectedCourse] });
      setDialogOpen(false);
      setEditingLesson(null);
      setFileUrl("");
    },
  });

  const deleteLessonMutation = useDeleteLesson({
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["lessons", selectedCourse] });
      setDeleteDialogOpen(false);
      setLessonToDelete(null);
    },
  });

  // 🟦 فتح نافذة تعديل/إضافة
  const handleEdit = (lesson) => {
    setEditingLesson(lesson);
    setFileUrl(lesson?.file_url || "");
    setDialogOpen(true);
  };

  // 🟥 فتح نافذة الحذف
  const handleDelete = (lesson) => {
    setLessonToDelete(lesson);
    setDeleteDialogOpen(true);
  };

  // 🟥 تأكيد الحذف
  const confirmDelete = () => {
    if (!lessonToDelete) return;
    deleteLessonMutation.mutate(lessonToDelete.id);
  };

  return (
    <div className="p-6 md:p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* 🧭 Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Lessons</h1>
            <p className="text-gray-500 mt-1">Organize your course content</p>
          </div>
          <div className="flex gap-3 items-center">
            <CourseSelect
              myCourses={myCourses}
              selectedCourse={selectedCourse}
              setSelectedCourse={setSelectedCourse}
            />
            {selectedCourse && (
              <button
                className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded flex items-center gap-2"
                onClick={() => {
                  setEditingLesson(null);
                  setFileUrl("");
                  setDialogOpen(true);
                }}
              >
                Add Lesson
              </button>
            )}
          </div>
        </div>

        {/* 🧾 قائمة الدروس */}
        {selectedCourse && (
          <>
            <LessonsList
              lessons={lessons}
              isLoading={lessonsLoading}
              selectedCourse={selectedCourse}
              onEdit={handleEdit}
              onDelete={handleDelete}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />

            {/* 🔵 Progress لكل درس */}
            {lessons.map((lesson) => (
              <LessonProgress key={lesson.id} lessonId={lesson.id} />
            ))}
          </>
        )}

        {/* 🟢 نافذة الإضافة والتعديل */}
        <LessonDialog
          open={dialogOpen}
          setOpen={setDialogOpen}
          lesson={editingLesson}
          setLesson={setEditingLesson}
          fileUrl={fileUrl}
          setFileUrl={setFileUrl}
          uploading={uploading}
          setUploading={setUploading}
          createMutation={createLessonMutation}
          updateMutation={updateLessonMutation}
          selectedCourse={selectedCourse}
          lessons={lessons}
        />

        {/* 🟥 نافذة الحذف */}
        <DeleteDialog
          open={deleteDialogOpen}
          setOpen={setDeleteDialogOpen}
          lesson={lessonToDelete}
          onConfirm={confirmDelete}
        />
      </div>
    </div>
  );
}
