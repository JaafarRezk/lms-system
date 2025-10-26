import React from "react";
import { BookOpen, User, Clock } from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <div className="p-5 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition duration-200">
      {course.cover_url && (
        <img
          src={course.cover_url}
          alt={course.title}
          className="w-full h-40 object-cover rounded-lg mb-4"
        />
      )}
      <h3 className="text-lg font-semibold text-gray-800 mb-1">{course.title}</h3>

      {course.teacher && (
        <p className="text-sm text-gray-600 flex items-center gap-2">
          <User className="w-4 h-4 text-gray-500" /> {course.teacher.full_name}
        </p>
      )}

      <div className="flex justify-between items-center mt-3 text-sm text-gray-500">
        <span className="flex items-center gap-1">
          <BookOpen className="w-4 h-4" /> {course.lessons?.length || 0} Lessons
        </span>
        {course.duration && (
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" /> {course.duration}
          </span>
        )}
      </div>

      <p
        className={`mt-3 inline-block px-3 py-1 text-xs font-semibold rounded-full ${
          course.status === "published"
            ? "bg-green-100 text-green-700"
            : course.status === "draft"
            ? "bg-yellow-100 text-yellow-700"
            : "bg-gray-100 text-gray-600"
        }`}
      >
        {course.status}
      </p>
    </div>
  );
}
