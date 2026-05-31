"use client";

import Link from "next/link";

export default function TripCard({ trip }) {
  return (
    <div className="card-hover">
      <h2 className="text-xl font-bold text-slate-900 mb-2">
        📍 {trip.destination}
      </h2>

      <p className="text-muted mb-1">{trip.days} days</p>
      <p className="text-muted mb-3 capitalize">Budget: {trip.budgetType}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {trip.interests?.map((interest) => (
          <span key={interest} className="badge">
            {interest}
          </span>
        ))}
      </div>

      <p className="text-sm text-slate-500 mb-4">
        Created: {new Date(trip.createdAt).toLocaleDateString()}
      </p>

      <Link href={`/trips/${trip._id}`} className="btn-primary text-sm py-2">
        View Trip
      </Link>
    </div>
  );
}
