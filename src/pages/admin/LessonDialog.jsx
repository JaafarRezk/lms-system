// src/pages/admin/LessonDialog.jsx
import React, { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/Dialog";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/Textarea";
import { Label } from "../../components/ui/Label";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../../components/ui/Select";
import { Upload } from "lucide-react";

export default function LessonDialog({
  open,
  setOpen,
  lesson,
  setLesson,
  fileUrl,
  setFileUrl,
  uploading,
  setUploading,
  createMutation,
  updateMutation,
  selectedCourse,
  lessons = [],
}) {
  const [formData, setFormData] = useState({
    title: "",
    content: "",
    type: "text",
    duration: "",
  });

  useEffect(() => {
    if (lesson) {
      setFormData({
        title: lesson.title || "",
        content: lesson.content || "",
        type: lesson.type || "text",
        duration: lesson.duration || "",
      });
      setFileUrl(lesson.file_url || "");
    } else {
      setFormData({ title: "", content: "", type: "text", duration: "" });
      setFileUrl("");
    }
  }, [lesson, setFileUrl, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const maxOrder = lessons.length > 0 ? Math.max(...lessons.map((l) => l.order || 0)) : 0;

    const lessonData = {
      course_id: selectedCourse,
      title: formData.title,
      content: formData.content,
      type: formData.type,
      duration: formData.duration,
      file_url: fileUrl || lesson?.file_url || "",
      order: lesson ? lesson.order : maxOrder + 1,
    };

    if (lesson) {
      // ✅ تعديل الدرس
      updateMutation.mutate({ id: lesson.id, data: lessonData });
    } else {
      // ✅ إضافة درس جديد
      createMutation.mutate(lessonData);
    }

    setOpen(false);
    setLesson(null);
  };

  // ✅ رفع ملف بسيط (اختياري)
  const handleUploadFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    try {
      const fakeUrl = URL.createObjectURL(file);
      setFileUrl(fakeUrl);
    } catch (err) {
      console.error("Error uploading file:", err);
    } finally {
      setUploading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{lesson ? "Edit Lesson" : "Add New Lesson"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="title">Lesson Title</Label>
            <Input
              id="title"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              placeholder="Lesson Title"
            />
          </div>

          <div>
            <Label htmlFor="content">Description</Label>
            <Textarea
              id="content"
              name="content"
              rows={3}
              value={formData.content}
              onChange={handleChange}
              placeholder="Lesson description..."
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="type">Lesson Type</Label>
              <Select
                name="type"
                value={formData.type}
                onValueChange={(val) => setFormData((prev) => ({ ...prev, type: val }))}
              >
                <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="video">Video</SelectItem>
                  <SelectItem value="pdf">PDF</SelectItem>
                  <SelectItem value="text">Text</SelectItem>
                  <SelectItem value="quiz">Quiz</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                placeholder="15 minutes"
              />
            </div>
          </div>

          <div>
            <Label>Lesson File</Label>
            <div className="mt-2 flex items-center gap-4">
              {fileUrl && (
                <a
                  href={fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 text-sm"
                >
                  View file
                </a>
              )}
              <label className="cursor-pointer">
                <div className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                  <Upload className="w-4 h-4 inline mr-2" />
                  {uploading ? "Uploading..." : "Upload File"}
                </div>
                <input
                  type="file"
                  onChange={handleUploadFile}
                  className="hidden"
                  disabled={uploading}
                />
              </label>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              {lesson ? "Update Lesson" : "Add Lesson"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
