import React, { useState } from "react";
import {
  useAssignments,
  useCreateAssignment,
  useUpdateAssignment,
  useDeleteAssignment,
} from "../../hooks/useAssignments";
import { useCourses } from "../../hooks/useCourses";
import { useSubmissions, useGradeSubmission } from "../../hooks/useSubmissions";
import { Card, CardContent } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/Textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/Dialog";
import { Label } from "../../components/ui/Label";
import { Badge } from "../../components/ui/badge";
import { Plus, Edit, Trash2, FileText, Calendar, Clock, CheckCircle } from "lucide-react";
import { format } from "date-fns";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "../../components/ui/tabs"; // استدعاء Tabs المعدلة

export default function Assignments() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [gradeDialogOpen, setGradeDialogOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [selectedSubmission, setSelectedSubmission] = useState(null);

  // --- React Query Hooks
  const { data: assignmentsData, isLoading: loadingAssignments } = useAssignments();
  const { data: coursesData } = useCourses();
  const { data: submissionsData } = useSubmissions();

  const createMutation = useCreateAssignment();
  const updateMutation = useUpdateAssignment();
  const deleteMutation = useDeleteAssignment();
  const gradeMutation = useGradeSubmission();

  const assignments = assignmentsData?.data ?? [];
  const submissions = submissionsData?.data ?? [];
  const courses = Array.isArray(coursesData) ? coursesData : coursesData?.data ?? [];

  // --- Handlers
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    if (editing) updateMutation.mutate({ id: editing.id, data });
    else createMutation.mutate(data);
    setDialogOpen(false);
    setEditing(null);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this assignment?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleGrade = (submission) => {
    setSelectedSubmission(submission);
    setGradeDialogOpen(true);
  };

  const handleGradeSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    gradeMutation.mutate({
      id: selectedSubmission.id,
      data: { grade: data.grade, feedback: data.feedback, status: "graded" },
    });
    setGradeDialogOpen(false);
    setSelectedSubmission(null);
  };

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Assignments</h1>
            <p className="text-gray-500">Manage assignments and student submissions</p>
          </div>
          <Button onClick={() => setDialogOpen(true)} className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" /> New Assignment
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="assignments">
          <TabsList>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="submissions">
              Submissions
              {submissions.filter((s) => s.status === "pending").length > 0 && (
                <Badge className="ml-2 bg-red-500 text-white">
                  {submissions.filter((s) => s.status === "pending").length}
                </Badge>
              )}
            </TabsTrigger>
          </TabsList>

          {/* Assignments Tab */}
          <TabsContent value="assignments">
            {loadingAssignments ? (
              <p>Loading assignments...</p>
            ) : assignments.length > 0 ? (
              assignments.map((a) => (
                <Card key={a.id} className="shadow-md bg-white border-none mb-4">
                  <CardContent className="p-6 flex justify-between items-start">
                    <div className="flex gap-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center">
                        <FileText className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{a.title}</h3>
                        <p className="text-gray-600">{a.description}</p>
                        <div className="mt-2 flex gap-2">
                          <Badge variant="outline">{a.max_grade} pts</Badge>
                          <Badge>
                            <Calendar className="w-3 h-3 mr-1" />
                            {format(new Date(a.due_date), "MMM d")}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => {
                          setEditing(a);
                          setDialogOpen(true);
                        }}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="text-red-600"
                        onClick={() => handleDelete(a.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))
            ) : (
              <Card className="text-center p-8 bg-white shadow">
                <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">
                  No assignments yet. Click the button above to create one.
                </p>
              </Card>
            )}
          </TabsContent>

          {/* Submissions Tab */}
          <TabsContent value="submissions">
            {submissions.length > 0 ? (
              submissions.map((s) => {
                const assignment = assignments.find((a) => a.id === s.assignment_id);
                if (!assignment) return null;
                return (
                  <Card key={s.id} className="shadow-md bg-white border-none mb-4">
                    <CardContent className="p-6 flex gap-4 items-start">
                      <div
                        className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                          s.status === "graded" ? "bg-green-50" : "bg-yellow-50"
                        }`}
                      >
                        {s.status === "graded" ? (
                          <CheckCircle className="text-green-600" />
                        ) : (
                          <Clock className="text-yellow-600" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">{assignment.title}</h3>
                        <p className="text-sm text-gray-500 mb-2">
                          Submitted by {s.student_name} • {format(new Date(s.created_at), "PPp")}
                        </p>
                        {s.content && <p className="text-gray-600 mb-3">{s.content}</p>}
                        {s.file_url && (
                          <a
                            href={s.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-blue-600 text-sm hover:underline mb-3 block"
                          >
                            View Submission File
                          </a>
                        )}
                        {s.feedback && (
                          <div className="mt-3 p-4 bg-blue-50 rounded-lg">
                            <p className="text-sm font-semibold text-gray-900 mb-1">Feedback:</p>
                            <p className="text-sm text-gray-600">{s.feedback}</p>
                          </div>
                        )}
                        {s.status === "pending" && (
                          <Button
                            className="mt-4 bg-blue-600 hover:bg-blue-700"
                            onClick={() => handleGrade(s)}
                          >
                            Grade Submission
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })
            ) : (
              <Card className="text-center p-8 bg-white shadow">
                <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
                <p className="text-gray-600">No submissions found.</p>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Dialog: Create/Edit Assignment */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(v) => {
          setDialogOpen(v);
          if (!v) setEditing(null);
        }}
      >
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editing ? "Edit Assignment" : "New Assignment"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="course_id">Course</Label>
              <select
                id="course_id"
                name="course_id"
                required
                defaultValue={editing?.course_id || ""}
                className="w-full mt-2 border p-2 rounded-lg"
              >
                <option value="">Select course</option>
                {courses.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" required defaultValue={editing?.title} />
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={editing?.description} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="due_date">Due Date</Label>
                <Input
                  id="due_date"
                  name="due_date"
                  type="date"
                  required
                  defaultValue={editing?.due_date?.split("T")[0]}
                />
              </div>
              <div>
                <Label htmlFor="max_grade">Max Grade</Label>
                <Input
                  id="max_grade"
                  name="max_grade"
                  type="number"
                  required
                  defaultValue={editing?.max_grade || 100}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                {editing ? "Update" : "Create"}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Dialog: Grade Submission */}
      <Dialog open={gradeDialogOpen} onOpenChange={setGradeDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>Grade Submission</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleGradeSubmit} className="space-y-4">
            <div>
              <Label>Student</Label>
              <Input value={selectedSubmission?.student_name || ""} disabled />
            </div>
            <div>
              <Label htmlFor="grade">Grade</Label>
              <Input
                id="grade"
                name="grade"
                type="number"
                required
                min="0"
                max={assignments.find((a) => a.id === selectedSubmission?.assignment_id)?.max_grade || 100}
                placeholder="0-100"
              />
            </div>
            <div>
              <Label htmlFor="feedback">Feedback</Label>
              <Textarea id="feedback" name="feedback" rows={3} />
            </div>
            <div className="flex justify-end gap-2">
              <Button type="button" variant="outline" onClick={() => setGradeDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                Submit Grade
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
