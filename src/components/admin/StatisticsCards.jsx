import React from 'react';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { BookOpen, Users, FileText, Award, TrendingUp } from 'lucide-react';

export default function StatisticsCards({
  totalCourses = 0,
  totalStudents = 0,
  submissions = [],
  pendingSubmissions = 0,
  avgGrade = 0,
}) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* Active Courses */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white hover:shadow-xl transition-all">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <BookOpen className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <p className="text-3xl font-bold mb-1">{totalCourses}</p>
          <p className="text-blue-100 text-sm">Active Courses</p>
        </CardContent>
      </Card>

      {/* Total Students */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white hover:shadow-xl transition-all">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <p className="text-3xl font-bold mb-1">{totalStudents}</p>
          <p className="text-green-100 text-sm">Total Students</p>
        </CardContent>
      </Card>

      {/* Total Submissions */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white hover:shadow-xl transition-all">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            {pendingSubmissions > 0 && (
              <Badge className="bg-white text-purple-600">
                {pendingSubmissions}
              </Badge>
            )}
          </div>
          <p className="text-3xl font-bold mb-1">{submissions?.length || 0}</p>
          <p className="text-purple-100 text-sm">Total Submissions</p>
        </CardContent>
      </Card>

      {/* Average Grade */}
      <Card className="border-none shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white hover:shadow-xl transition-all">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <TrendingUp className="w-5 h-5 opacity-70" />
          </div>
          <p className="text-3xl font-bold mb-1">{avgGrade}%</p>
          <p className="text-orange-100 text-sm">Average Grade</p>
        </CardContent>
      </Card>
    </div>
  );
}
