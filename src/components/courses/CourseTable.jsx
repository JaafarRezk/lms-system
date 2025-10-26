import React from "react";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Edit, Trash2, Eye } from "lucide-react";
import { Link } from "react-router-dom";

export const CourseTable = ({ courses, handleEdit, handleDelete }) => {
  if (!courses || courses.length === 0) {
    return (
      <p className="text-gray-500 text-center py-10">No courses available.</p>
    );
  }

  return (
    <div className="overflow-x-auto bg-white shadow-sm border border-gray-200 rounded-xl">
      <table className="min-w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-700">
          <tr>
            <th className="p-3 border-b font-medium">Title</th>
            <th className="p-3 border-b font-medium">Category</th>
            <th className="p-3 border-b font-medium">Students</th>
            <th className="p-3 border-b font-medium">Status</th>
            <th className="p-3 border-b font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id} className="hover:bg-gray-50">
              <td className="p-3 border-b">{course.title}</td>
              <td className="p-3 border-b">{course.category}</td>
              <td className="p-3 border-b">{course.enrollments?.length || 0}</td>
              <td className="p-3 border-b">
                <Badge className={
                  course.status === "published" ? "bg-green-100 text-green-700" :
                  course.status === "draft" ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-600"
                }>
                  {course.status}
                </Badge>
              </td>
              <td className="p-3 border-b flex gap-2">
                <Link to={`/lessons?courseId=${course.id}`}>
                  <Button variant="outline" size="icon">
                    <Eye className="w-4 h-4" />
                  </Button>
                </Link>
                <Button variant="outline" size="icon" onClick={() => handleEdit(course)}>
                  <Edit className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon" onClick={() => handleDelete(course.id)} className="text-red-600">
                  <Trash2 className="w-4 h-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
