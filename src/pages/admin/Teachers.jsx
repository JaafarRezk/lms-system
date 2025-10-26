import React, { useState } from "react";
import {
  useTeachers,
  useCreateTeacher,
  useUpdateTeacher,
  useDeleteTeacher,
} from "../../hooks/useTeachers";
import { Card, CardContent } from "../../components/ui/card";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";

export default function TeachersPage() {
  const { data: teachersData, isLoading } = useTeachers();
  const createMutation = useCreateTeacher();
  const updateMutation = useUpdateTeacher();
  const deleteMutation = useDeleteTeacher();

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    specialization: "",
    bio: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      updateMutation.mutate({ id: editing.id, data: form });
    } else {
      createMutation.mutate(form);
    }
    setForm({ full_name: "", email: "", specialization: "", bio: "" });
    setEditing(null);
  };

  const handleEdit = (teacher) => {
    setForm({
      full_name: teacher.full_name,
      email: teacher.email,
      specialization: teacher.specialization || "",
      bio: teacher.bio || "",
    });
    setEditing(teacher);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) deleteMutation.mutate(id);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Teachers Management</h1>

      {/* Form */}
      <Card className="mb-6 p-4 shadow-lg">
        <form
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4 items-center"
        >
          <input
            name="full_name"
            value={form.full_name}
            onChange={handleChange}
            placeholder="Full Name"
            required
            className="border p-2 rounded w-full"
          />
          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            required
            className="border p-2 rounded w-full"
          />
          <input
            name="specialization"
            value={form.specialization}
            onChange={handleChange}
            placeholder="Specialization"
            className="border p-2 rounded w-full"
          />
          <textarea
            name="bio"
            value={form.bio}
            onChange={handleChange}
            placeholder="Bio"
            className="border p-2 rounded w-full"
          />
          <Button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            {editing ? "Update" : "Create"}
          </Button>
        </form>
      </Card>

      {/* List */}
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachersData?.length > 0 ? (
            teachersData.map((t) => (
              <Card key={t.id} className="p-4 shadow hover:shadow-lg flex flex-col">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="w-12 h-12">
                    <AvatarFallback>{t.full_name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{t.full_name}</p>
                    <p className="text-sm text-gray-500">{t.email}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mb-2">
                  <span className="font-semibold">Specialization:</span> {t.specialization}
                </p>
                <p className="text-sm text-gray-600 mb-4">
                  <span className="font-semibold">Bio:</span> {t.bio}
                </p>
                <div className="flex gap-2 mt-auto">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(t)}
                  >
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleDelete(t.id)}
                  >
                    Delete
                  </Button>
                </div>
              </Card>
            ))
          ) : (
            <p className="text-gray-500 col-span-full text-center">
              No teachers found
            </p>
          )}
        </div>
      )}
    </div>
  );
}
