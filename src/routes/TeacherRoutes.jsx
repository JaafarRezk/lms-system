import React from "react";
import { Routes, Route } from "react-router-dom";
import TeacherDashboard from "../pages/teacher/Dashboard";
import MyCourses from "../pages/teacher/MyCourses";
import Assignments from "../pages/teacher/Assignments";
import Grades from "../pages/teacher/Grades";

export default function TeacherRoutes() {
  return (
    <Routes>
      <Route path="/" element={<TeacherDashboard />} />
      <Route path="courses" element={<MyCourses />} />
      <Route path="assignments" element={<Assignments />} />
      <Route path="grades" element={<Grades />} />
    </Routes>
  );
}
