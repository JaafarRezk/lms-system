import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../../components/ui/Dialog";
import { Button } from "../../components/ui/button";

export default function DeleteDialog({ open, setOpen, lesson, onConfirm }) {
  if (!lesson) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm Delete</DialogTitle>
        </DialogHeader>
        <div>
          Are you sure you want to delete <strong>{lesson.title}</strong>?
        </div>
        <div className="flex justify-end gap-2 mt-4">
          <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
          <Button className="bg-red-600 text-white" onClick={() => { onConfirm(); setOpen(false); }}>
            Delete
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
