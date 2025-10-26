import React from "react";
import { useLessons } from "../../hooks/useLessons";
import { Card, CardContent } from "../../components/ui/card";
import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Video, FileText, BookOpen, GripVertical, Edit, Trash2 } from "lucide-react";

export default function LessonsList({ selectedCourse, onEdit, onDelete, currentPage = 1 }) {
  const { data: lessonsResponse, isLoading } = useLessons(selectedCourse, currentPage);
  const lessons = lessonsResponse?.data || [];

  const getTypeIcon = (type) => {
    switch (type) {
      case "video":
        return <Video className="w-5 h-5 text-blue-600" />;
      case "pdf":
        return <FileText className="w-5 h-5 text-red-600" />;
      case "text":
        return <BookOpen className="w-5 h-5 text-green-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  if (isLoading) return <div>Loading lessons...</div>;
  if (!lessons.length) return <div>No lessons yet</div>;

  return (
    <div className="space-y-4">
      {lessons.map((lesson, index) => (
        <Card
          key={lesson.id}
          className="border-none shadow-lg bg-white hover:shadow-xl transition-all"
        >
          <CardContent className="p-6 flex items-start gap-4">
            {/* ترتيب الدرس */}
            <div className="flex items-center gap-3">
              <GripVertical className="w-5 h-5 text-gray-400 cursor-move" />
              <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center font-bold text-gray-600">
                {index + 1}
              </div>
            </div>

            {/* أيقونة نوع الدرس */}
            <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
              {getTypeIcon(lesson.type)}
            </div>

            {/* محتوى الدرس */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 mb-2">
                <div>
                  <h3 className="font-bold text-lg text-gray-900">{lesson.title}</h3>
                  {lesson.content && (
                    <p className="text-gray-600 text-sm mt-1">{lesson.content}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{lesson.type}</Badge>
                  {lesson.duration && <Badge variant="outline">{lesson.duration}</Badge>}
                </div>
              </div>

              {/* رابط الملف إذا موجود */}
              {lesson.file_url && (
                <a
                  href={lesson.file_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm hover:underline"
                >
                  View File
                </a>
              )}
            </div>

            {/* أزرار التعديل والحذف */}
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => onEdit(lesson)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onDelete(lesson)}
                className="text-red-600"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
