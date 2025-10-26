import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "../layouts/Layout";

import Dashboard from "../pages/admin/Dashboard";
import Users from "../pages/admin/Users";
import Courses from "../pages/admin/Courses";
import Lessons from "../pages/admin/Lessons";
import Assignments from "../pages/admin/Assignments";
import StudentAssignments from "../pages/admin/StudentAssignments";
import StudentsPage from "../pages/admin/Students";
import TeachersPage from "../pages/admin/Teachers";
// يمكنك إضافة الصفحات الأخرى لاحقًا مثل Messages، Analytics، Notifications

export default function AdminRoutes() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <Routes>
      <Route path="/" element={<Layout currentUser={user} />}>
        {/* Default Dashboard */}
        <Route index element={<Dashboard />} />
        <Route path="users" element={<Users />} />
        <Route path="courses" element={<Courses />} />
        <Route path="lessons" element={<Lessons />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="students_assignments" element={<StudentAssignments />} />
        <Route path="students" element={<StudentsPage />} />
        <Route path="teachers" element={<TeachersPage />} />
        {/* يمكن إضافة باقي الصفحات لاحقًا */}
      </Route>
    </Routes>
  );
}
