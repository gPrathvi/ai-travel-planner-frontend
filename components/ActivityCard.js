"use client";

export default function ActivityCard({ activity, index, onRemove }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4">
      <div className="flex justify-between items-start gap-4">
        <div>
          <p className="text-sm font-semibold text-indigo-600">
            {activity.time}
          </p>

          <h4 className="text-lg font-semibold text-slate-900 mt-1">
            {activity.title}
          </h4>

          <p className="text-muted mt-2">{activity.description}</p>
        </div>

        <button onClick={() => onRemove(index)} className="btn-danger shrink-0">
          Remove
        </button>
      </div>
    </div>
  );
}
