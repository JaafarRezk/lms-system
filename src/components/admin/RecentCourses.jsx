import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';
import { BookOpen, Plus, ArrowRight } from 'lucide-react';

export default function RecentCourses({ courses = [], enrollments = [] }) {
  return (
    <Card className="border-none shadow-lg bg-white">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Recent Courses</span>
          <Link to="/admin/courses">
            <Button variant="ghost" size="sm">
              View All <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {courses.length > 0 ? (
          courses.map((course) => {
            const courseStudents = enrollments.filter(
              (e) => e.course_title === course.title
            ).length;
            return (
              <div
                key={course.id}
                className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
              >
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-gray-900 truncate">
                    {course.title}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {courseStudents} students enrolled
                  </p>
                </div>
                <Badge
                  className={
                    course.status === 'published'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }
                >
                  {course.status || 'draft'}
                </Badge>
              </div>
            );
          })
        ) : (
          <div className="text-center py-8">
            <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500 mb-4">No courses yet</p>
            <Link to="/courses">
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Course
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
