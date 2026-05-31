"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import Navbar from "../../../components/Navbar";
import ProtectedRoute from "../../../components/ProtectedRoute";

import { createTrip } from "../../../services/tripService";

const INTERESTS = [
  "Food",
  "Culture",
  "Adventure",
  "Shopping",
  "Nature",
  "Nightlife",
];

export default function NewTripPage() {
  const router = useRouter();

  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [budgetType, setBudgetType] = useState("medium");
  const [interests, setInterests] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (interest) => {
    if (interests.includes(interest)) {
      setInterests(interests.filter((i) => i !== interest));
    } else {
      setInterests([...interests, interest]);
    }
  };

  const handleCreate = async () => {
    try {
      setLoading(true);

      const response = await createTrip({
        destination,
        days,
        budgetType,
        interests,
      });

      router.push(`/trips/${response.data._id}`);
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to create trip");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="page-shell min-h-screen">
        <Navbar />

        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="heading-page mb-2">Create new trip</h1>
          <p className="text-muted mb-8">
            Tell us where you want to go and we&apos;ll build your plan.
          </p>

          <div className="card space-y-5">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Destination
              </label>
              <input
                type="text"
                placeholder="e.g. Tokyo, Japan"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Number of days
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={days}
                onChange={(e) => setDays(Number(e.target.value))}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Budget level
              </label>
              <select
                value={budgetType}
                onChange={(e) => setBudgetType(e.target.value)}
                className="select-field"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <h3 className="text-sm font-medium text-slate-700 mb-3">
                Interests
              </h3>
              <div className="flex flex-wrap gap-3">
                {INTERESTS.map((interest) => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => toggleInterest(interest)}
                    className={
                      interests.includes(interest)
                        ? "chip-active"
                        : "chip-inactive"
                    }
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCreate}
              disabled={loading || !destination.trim()}
              className="btn-primary w-full sm:w-auto"
            >
              {loading ? "Creating..." : "Create Trip"}
            </button>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
