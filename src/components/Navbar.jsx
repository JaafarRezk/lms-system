// src/components/Navbar.jsx
import React from "react";

export default function Navbar({ user, onLogout }) {
  return (
    <nav className="flex justify-between bg-white p-3 shadow-sm">
      <h3>Welcome, {user.name}</h3>
      <button
        onClick={onLogout}
        className="bg-red-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </nav>
  );
}
