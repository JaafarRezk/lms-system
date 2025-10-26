import React from "react";
import { useCurrentUser, useCourses, useEnrollments, useSubmissions } from "../../hooks/useDashboard";
import StatisticsCards from "../../components/admin/StatisticsCards";
import RecentCourses from "../../components/admin/RecentCourses";
import PendingSubmissions from "../../components/admin/PendingSubmissions";
import StudentEnrollmentChart from "../../components/admin/StudentEnrollmentChart";
import Layout from "../../layouts/Layout"; // استدعاء الـ Layout

export default function Dashboard() {
  const { data: user, isLoading: userLoading } = useCurrentUser();
  const { data: coursesData, isLoading: coursesLoading } = useCourses();
  const { data: enrollmentsData, isLoading: enrollmentsLoading } = useEnrollments();
  const { data: submissionsData, isLoading: submissionsLoading } = useSubmissions();

  if (userLoading || coursesLoading || enrollmentsLoading || submissionsLoading) {
    return <div className="p-6 text-gray-500">Loading dashboard...</div>;
  }

  const courses = coursesData?.data || [];
  const enrollments = enrollmentsData?.data || [];
  const submissions = submissionsData?.data || [];

  // آخر 5 كورسات حسب التاريخ
  const recentCourses = [...courses]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  const totalStudents = enrollments.length;
  const pendingSubmissions = submissions.length;
  const avgGrade = 0;

  const courseData = courses.slice(0, 5).map(c => ({
    name: c.title.length > 10 ? c.title.substring(0, 10) + "…" : c.title,
    students: enrollments.filter(e => e.course_title === c.title).length,
  }));

  return (
  
      <div className="p-6 md:p-8 bg-gradient-to-br from-gray-50 to-blue-50 min-h-screen space-y-6">
        <h1 className="text-3xl font-bold text-gray-900">Welcome back, {user?.full_name || "Admin"}! 👋</h1>

        <StatisticsCards
          totalCourses={courses.length}
          totalStudents={totalStudents}
          submissions={submissions}
          pendingSubmissions={pendingSubmissions}
          avgGrade={avgGrade}
        />

        <div className="grid lg:grid-cols-2 gap-6">
          <StudentEnrollmentChart courseData={courseData} />
          <RecentCourses courses={recentCourses} enrollments={enrollments} />
        </div>

        {pendingSubmissions > 0 && <PendingSubmissions pendingSubmissions={pendingSubmissions} />}
      </div>
  );
}
