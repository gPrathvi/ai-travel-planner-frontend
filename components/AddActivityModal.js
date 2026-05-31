"use client";

import { useState } from "react";

export default function AddActivityModal({ isOpen, onClose, onSubmit }) {
  const [time, setTime] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!time || !title || !description) {
      alert("All fields are required");
      return;
    }

    onSubmit({ time, title, description });
    setTime("");
    setTitle("");
    setDescription("");
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="card w-full max-w-md shadow-2xl">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">
          Add activity
        </h2>

        <label className="block text-sm font-medium text-slate-700 mb-1">
          Time
        </label>
        <input
          type="text"
          placeholder="e.g. 9:00 AM"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="input-field mb-3"
        />

        <label className="block text-sm font-medium text-slate-700 mb-1">
          Title
        </label>
        <input
          type="text"
          placeholder="Activity name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field mb-3"
        />

        <label className="block text-sm font-medium text-slate-700 mb-1">
          Description
        </label>
        <textarea
          placeholder="What will you do?"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="textarea-field mb-4"
          rows={4}
        />

        <div className="flex gap-3">
          <button onClick={handleSubmit} className="btn-primary">
            Add
          </button>
          <button onClick={onClose} className="btn-secondary">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
