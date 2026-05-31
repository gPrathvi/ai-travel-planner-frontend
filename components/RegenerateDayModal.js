"use client";

import { useState } from "react";

export default function RegenerateDayModal({ isOpen, onClose, onSubmit }) {
  const [instruction, setInstruction] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!instruction) {
      alert("Instruction required");
      return;
    }

    onSubmit(instruction);
    setInstruction("");
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Regenerate day
        </h2>

        <label className="block text-sm font-medium text-slate-700 mb-1">
          Instructions for AI
        </label>
        <textarea
          rows={5}
          value={instruction}
          onChange={(e) => setInstruction(e.target.value)}
          placeholder="Example: More outdoor activities and less shopping"
          className="textarea-field mb-4"
        />

        <div className="flex gap-3">
          <button onClick={handleSubmit} className="btn-warning">
            Regenerate
          </button>
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
