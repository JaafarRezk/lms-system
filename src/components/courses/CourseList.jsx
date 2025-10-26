import React from "react";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { BookOpen, Users, Edit, Trash2, Eye } from "lucide-react";
import { Link } from "react-router-dom";

export const CourseList = ({ courses, handleEdit, handleDelete }) => {
  if (!courses || courses.length === 0) {
    return (
      <p className="text-gray-500 text-center py-10">No courses available.</p>
    );
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {courses.map((course) => (
        <Card key={course.id} className="border-none shadow-lg hover:shadow-xl transition">
          <div className="relative h-48 bg-gradient-to-br from-blue-500 to-purple-600">
            {course.cover_url ? (
              <img src={course.cover_url} alt={course.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <BookOpen className="w-16 h-16 text-white opacity-50" />
              </div>
            )}
            <div className="absolute top-4 right-4">
              <Badge className={
                course.status === "published" ? "bg-green-500" :
                course.status === "draft" ? "bg-yellow-500" : "bg-gray-500"
              }>
                {course.status}
              </Badge>
            </div>
          </div>

          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-2">{course.title}</h3>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{course.description}</p>

            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Users className="w-4 h-4" /> {course.enrollments?.length || 0} students
              </div>
              {course.category && <Badge variant="outline">{course.category}</Badge>}
            </div>

            <div className="flex gap-2">
              <Link to={`/admin/lessons`} className="flex-1">
                <Button variant="outline" className="w-full">
                  <Eye className="w-4 h-4 mr-2" /> View Lessons
                </Button>
              </Link>
              <Button variant="outline" size="icon" onClick={() => handleEdit(course)}>
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" onClick={() => handleDelete(course.id)} className="text-red-600">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
