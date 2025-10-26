// src/components/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ role }) {
  const menu =
    role === "admin"
      ? [
          { to: "/admin", label: "Dashboard" },
          { to: "/admin/users", label: "Users" },
          { to: "/admin/courses", label: "Courses" },
        ]
      : [
          { to: "/teacher", label: "Dashboard" },
          { to: "/teacher/my-courses", label: "My Courses" },
          { to: "/teacher/assignments", label: "Assignments" },
        ];

  return (
    <aside className="w-64 bg-gray-800 text-white h-screen p-5">
      <h2 className="text-xl font-bold mb-6">🎓 LMS Dashboard</h2>
      <ul>
        {menu.map((m) => (
          <li key={m.to} className="mb-3">
            <Link to={m.to}>{m.label}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
