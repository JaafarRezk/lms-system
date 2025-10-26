import React, { useState } from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  ClipboardList,
  Users,
  MessageSquare,
  BarChart3,
  Bell,
  Settings,
  Menu,
  X,
  LogOut,
  User,
} from "lucide-react";

export default function Layout({ currentUser }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/admin" },
    { name: "Courses", icon: BookOpen, path: "/admin/courses" },
    { name: "Lessons", icon: FileText, path: "/admin/lessons" },
    { name: "Assignments", icon: ClipboardList, path: "/admin/assignments" },
    { name: "Students_Assignments", icon: ClipboardList, path: "/admin/students_assignments" },
    { name: "Students", icon: Users, path: "/admin/students" },
    { name: "Teachers", icon: Users, path: "/admin/teachers" },
    { name: "Messages", icon: MessageSquare, path: "/admin/messages" },
    { name: "Analytics", icon: BarChart3, path: "/admin/analytics" },
    { name: "Notifications", icon: Bell, path: "/admin/notifications" },
  ];

  const bottomNavigation = [
    { name: "Profile", icon: User, path: "/admin/profile" },
    { name: "Settings", icon: Settings, path: "/admin/settings" },
  ];

  const handleLogout = () => {
    console.log("Logout clicked");
    // هنا يمكنك مسح التوكن وإعادة التوجيه
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity ${
          sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-50 transform transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                EduFlow
              </h1>
              <button
                onClick={() => setSidebarOpen(false)}
                className="lg:hidden"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-1">Admin Dashboard</p>
          </div>

          <nav className="flex-1 overflow-y-auto p-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
              >
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive(item.path)
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </div>
              </Link>
            ))}
          </nav>

          <div className="border-t border-gray-200 p-4 space-y-2">
            {bottomNavigation.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
              >
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive(item.path)
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.name}</span>
                </div>
              </Link>
            ))}

            {currentUser && (
              <div className="mt-4 p-4 rounded-xl bg-gray-50">
                <div className="flex items-center gap-3 mb-3">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={currentUser.avatar_url} />
                    <AvatarFallback className="bg-blue-100 text-blue-700">
                      {currentUser.full_name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">
                      {currentUser.full_name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {currentUser.email}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleLogout}
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="lg:ml-64">
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
              <Menu className="w-6 h-6 text-gray-600" />
            </button>
            <div className="hidden lg:block" />
            <div className="flex items-center gap-4">
              {currentUser && (
                <div className="flex items-center gap-3">
                  <Avatar className="w-9 h-9">
                    <AvatarImage src={currentUser.avatar_url} />
                    <AvatarFallback className="bg-blue-100 text-blue-700 text-sm">
                      {currentUser.full_name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="hidden md:block">
                    <p className="text-sm font-semibold text-gray-900">
                      {currentUser.full_name}
                    </p>
                    <p className="text-xs text-gray-500">{currentUser.role}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Outlet for nested routes */}
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
