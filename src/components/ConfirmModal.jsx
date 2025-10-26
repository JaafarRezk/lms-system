// src/components/ConfirmModal.jsx
import { useState } from "react";
import { Button } from "./ui/button";

export default function ConfirmModal({ message, onConfirm, onCancel }) {
  const [open, setOpen] = useState(true);

  const handleCancel = () => {
    setOpen(false);
    if (onCancel) onCancel();
  };

  const handleConfirm = () => {
    setOpen(false);
    onConfirm();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded shadow-lg max-w-sm w-full text-center">
        <p className="mb-4">{message}</p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={handleCancel}>Cancel</Button>
          <Button variant="destructive" onClick={handleConfirm}>Confirm</Button>
        </div>
      </div>
    </div>
  );
}
