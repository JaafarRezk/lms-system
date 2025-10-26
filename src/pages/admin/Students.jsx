import React, { useState } from "react";
import {
  useStudents,
  useCreateStudent,
  useUpdateStudent,
  useDeleteStudent,
} from "../../hooks/useStudents";
import { Card, CardContent } from "../../components/ui/card";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Avatar, AvatarFallback } from "../../components/ui/avatar";
import { Users } from "lucide-react";

export default function StudentsPage() {
  const { data: studentsData, isLoading } = useStudents();
  const createMutation = useCreateStudent();
  const updateMutation = useUpdateStudent();
  const deleteMutation = useDeleteStudent();

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [searchTerm, setSearchTerm] = useState("");

  // تحديث form عند تغيير الحقول
  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // إنشاء / تحديث
  const handleSubmit = (e) => {
    e.preventDefault();
    if (editing) {
      updateMutation.mutate({ id: editing.id, data: form });
    } else {
      createMutation.mutate(form);
    }
    setForm({ name: "", email: "", phone: "" });
    setEditing(null);
  };

  // التعديل
  const handleEdit = (student) => {
    setForm({ name: student.name, email: student.email, phone: student.phone });
    setEditing(student);
  };

  // الحذف
  const handleDelete = (id) => {
    if (window.confirm("Are you sure?")) deleteMutation.mutate(id);
  };

  // البحث
  const filteredStudents = studentsData?.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  return (
    <div className="p-6 md:p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Students</h1>

      {/* Search */}
      <div className="mb-6">
        <Input
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {/* Form */}
      <Card className="mb-6">
        <CardContent>
          <form className="flex flex-col md:flex-row gap-4 items-center" onSubmit={handleSubmit}>
            <Input name="name" value={form.name} onChange={handleChange} placeholder="Name" required />
            <Input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
            <Input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" />
            <Button type="submit">{editing ? "Update" : "Create"}</Button>
          </form>
        </CardContent>
      </Card>

      {/* List */}
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredStudents.length > 0 ? (
            filteredStudents.map((s) => (
              <Card key={s.id} className="border-none shadow hover:shadow-lg">
                <CardContent className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-12 h-12">
                      <AvatarFallback>{s.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold">{s.name}</p>
                      <p className="text-sm text-gray-500">{s.email}</p>
                      <p className="text-sm text-gray-500">{s.phone}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => handleEdit(s)}>Edit</Button>
                    <Button size="sm" variant="destructive" onClick={() => handleDelete(s.id)}>Delete</Button>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card className="p-12 text-center">
              <Users className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No students found</p>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
