"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import Navbar from "../../components/Navbar";
import ProtectedRoute from "../../components/ProtectedRoute";
import TripCard from "../../components/TripCard";
import LoadingSpinner from "../../components/LoadingSpinner";

import { getTrips } from "../../services/tripService";

export default function DashboardPage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadTrips();
  }, []);

  const loadTrips = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getTrips();
      setTrips(response.data);
    } catch (err) {
      setError(
        err?.response?.data?.message ||
          "Failed to load trips"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="page-shell min-h-screen">
        <Navbar />

        <main className="page-content px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <h1 className="heading-page">
                My Trips
              </h1>

              <p className="text-muted mt-2">
                Manage and explore your travel plans
              </p>
            </div>

            <Link
              href="/trips/new"
              className="btn-primary text-center sm:w-auto w-full"
            >
              + New Trip
            </Link>
          </div>

          {loading && (
            <LoadingSpinner text="Loading your trips..." />
          )}

          {error && (
            <p className="rounded-lg bg-rose-50 border border-rose-200 text-rose-700 px-4 py-3 mb-6">
              {error}
            </p>
          )}

          {!loading && trips.length === 0 && (
            <div className="card text-center py-12">
              <div className="text-4xl mb-4">
                🗺️
              </div>

              <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                No trips yet
              </h2>

              <p className="text-muted mb-6">
                Create your first trip to get a personalized itinerary.
              </p>

              <Link
                href="/trips/new"
                className="btn-primary inline-block"
              >
                Create Trip
              </Link>
            </div>
          )}

          {!loading && trips.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {trips.map((trip) => (
                <TripCard
                  key={trip._id}
                  trip={trip}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}