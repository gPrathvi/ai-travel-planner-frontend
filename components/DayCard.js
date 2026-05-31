"use client";

import ActivityCard from "./ActivityCard";

export default function DayCard({
  day,
  onAddActivity,
  onRemoveActivity,
  onRegenerate,
}) {
  return (
    <div className="card">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Day {day.day}</h2>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => onAddActivity(day.day)}
            className="btn-success"
          >
            Add Activity
          </button>

          <button
            onClick={() => onRegenerate(day.day)}
            className="btn-warning"
          >
            Regenerate Day
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {day.activities?.map((activity, index) => (
          <ActivityCard
            key={index}
            activity={activity}
            index={index}
            onRemove={(activityIndex) =>
              onRemoveActivity(day.day, activityIndex)
            }
          />
        ))}
      </div>
    </div>
  );
}
