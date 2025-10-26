import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Textarea } from '../../components/ui/Textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../components/ui/Dialog';
import { Label } from '../../components/ui/Label';
import { Select, SelectItem } from '../../components/ui/Select';
import { Plus, Upload } from 'lucide-react';
import { courseService } from '../../services/courseService';
import { CourseList } from '../../components/courses/CourseList';
import { CourseTable } from '../../components/courses/CourseTable';
import { toast } from 'sonner'; 

export default function Courses({ currentUser }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [coverUrl, setCoverUrl] = useState('');
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);

  const queryClient = useQueryClient();

  const { data, isLoading, error } = useQuery({
    queryKey: ['courses', page],
    queryFn: () => courseService.getCourses(page),
    keepPreviousData: true,
  });

  const createCourseMutation = useMutation({
    mutationFn: (courseData) => courseService.createCourse(courseData),
    onSuccess: () => {
      toast.success('✅ Course created successfully');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      setDialogOpen(false);
      setEditingCourse(null);
      setCoverUrl('');
    },
    onError: () => toast.error('❌ Failed to create course'),
  });

  const updateCourseMutation = useMutation({
    mutationFn: ({ id, courseData }) => courseService.updateCourse(id, courseData),
    onSuccess: () => {
      toast.success('✅ Course updated successfully');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
      setDialogOpen(false);
      setEditingCourse(null);
      setCoverUrl('');
    },
    onError: () => toast.error('❌ Failed to update course'),
  });

  const deleteCourseMutation = useMutation({
    mutationFn: (id) => courseService.deleteCourse(id),
    onSuccess: () => {
      toast.success('🗑️ Course deleted successfully');
      queryClient.invalidateQueries({ queryKey: ['courses'] });
    },
    onError: () => toast.error('❌ Failed to delete course'),
  });

  // 🧾 حفظ (إضافة أو تعديل)
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    const courseData = {
      teacher_id: currentUser?.id,
      title: formData.get('title'),
      description: formData.get('description'),
      category: formData.get('category'),
      duration: formData.get('duration'),
      status: formData.get('status'),
      cover_url: coverUrl || editingCourse?.cover_url || '',
    };

    if (editingCourse) {
      updateCourseMutation.mutate({ id: editingCourse.id, courseData });
    } else {
      createCourseMutation.mutate(courseData);
    }
  };

  // 📝 فتح نافذة التعديل
  const handleEdit = (course) => {
    setEditingCourse(course);
    setCoverUrl(course.cover_url || '');
    setDialogOpen(true);
  };

  // 🗑️ حذف كورس
  const handleDelete = (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this course?');
    if (confirmed) {
      deleteCourseMutation.mutate(id);
    }
  };

  // 📁 رفع صورة الغلاف
  const handleUploadCover = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    try {
      const fileUrl = URL.createObjectURL(file); // تمثيلي فقط
      setCoverUrl(fileUrl);
    } catch (err) {
      console.error(err);
    }
    setUploading(false);
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
          <p className="text-gray-500 mt-1">Manage and organize your courses</p>
        </div>
        <Button
          onClick={() => setDialogOpen(true)}
          className="bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="w-4 h-4 mr-2" /> Create Course
        </Button>
      </div>

      {/* 📚 عرض الكورسات */}
      {isLoading ? (
        <p className="text-gray-500 text-center">Loading courses...</p>
      ) : error ? (
        <p className="text-red-500 text-center">Failed to load courses.</p>
      ) : (
        <>
          {viewMode === 'grid' ? (
            <CourseList courses={data?.data || []} handleEdit={handleEdit} handleDelete={handleDelete} />
          ) : (
            <CourseTable courses={data?.data || []} handleEdit={handleEdit} handleDelete={handleDelete} />
          )}

          {/* Pagination */}
          <div className="flex justify-center gap-3 mt-8">
            <Button disabled={page <= 1} onClick={() => setPage(page - 1)}>
              Previous
            </Button>
            <span>
              Page {data?.current_page} of {data?.last_page}
            </span>
            <Button
              disabled={page >= data?.last_page}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}

      {/* 🟦 Dialog (إضافة / تعديل) */}
      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          if (!open) {
            setEditingCourse(null);
            setCoverUrl('');
          }
          setDialogOpen(open);
        }}
      >
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{editingCourse ? 'Edit Course' : 'Create New Course'}</DialogTitle>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={editingCourse?.title} required />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={editingCourse?.description} rows={4} />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" defaultValue={editingCourse?.category} />
              </div>
              <div>
                <Label htmlFor="duration">Duration</Label>
                <Input id="duration" name="duration" defaultValue={editingCourse?.duration} />
              </div>
            </div>

            <div>
              <Label>Status</Label>
              <Select name="status" defaultValue={editingCourse?.status || 'draft'}>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="published">Published</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </Select>
            </div>

            <div>
              <Label>Cover Image</Label>
              <div className="flex items-center gap-4 mt-2">
                {(coverUrl || editingCourse?.cover_url) && (
                  <img src={coverUrl || editingCourse?.cover_url} alt="Cover" className="w-24 h-24 rounded-lg object-cover" />
                )}
                <label className="cursor-pointer">
                  <div className="px-4 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition">
                    <Upload className="w-4 h-4 inline mr-2" />
                    {uploading ? 'Uploading...' : 'Upload Cover'}
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadCover}
                    className="hidden"
                    disabled={uploading}
                  />
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
              <Button type="submit" className="bg-blue-600 hover:bg-blue-700">
                {editingCourse ? 'Update Course' : 'Create Course'}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
