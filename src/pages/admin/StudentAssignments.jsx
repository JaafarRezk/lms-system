import React from "react";
import { useAssignments } from "../../hooks/useAssignments";
import { useSubmitAssignment } from "../../hooks/useSubmissions";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Textarea } from "../../components/ui/Textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/Dialog";
import { useState } from "react";
import { FileText, Send } from "lucide-react";

export default function StudentAssignments() {
  const { data, isLoading } = useAssignments();
  const submitMutation = useSubmitAssignment();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = new FormData(e.target);
    const data = Object.fromEntries(form);
    submitMutation.mutate({
      assignmentId: selectedAssignment.id,
      data,
    });
    setDialogOpen(false);
  };

  const assignments = data?.data ?? [];

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4">My Assignments</h1>
      {isLoading ? (
        <p>Loading...</p>
      ) : (
        assignments.map((a) => (
          <div key={a.id} className="p-4 bg-white rounded-xl shadow mb-4 flex justify-between items-center">
            <div>
              <h2 className="font-semibold text-lg">{a.title}</h2>
              <p className="text-gray-500">{a.description}</p>
            </div>
            <Button
              onClick={() => {
                setSelectedAssignment(a);
                setDialogOpen(true);
              }}
            >
              <Send className="w-4 h-4 mr-2" /> Submit
            </Button>
          </div>
        ))
      )}

      {/* Submit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Submit Assignment</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Textarea name="submission_text" placeholder="Write your answer..." />
            <Input name="file_url" placeholder="Link to file (optional)" />
            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
              Submit
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
