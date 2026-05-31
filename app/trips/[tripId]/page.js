"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

import Navbar from "../../../components/Navbar";
import ProtectedRoute from "../../../components/ProtectedRoute";
import LoadingSpinner from "../../../components/LoadingSpinner";

import DayCard from "../../../components/DayCard";
import BudgetCard from "../../../components/BudgetCard";
import HotelCard from "../../../components/HotelCard";

import AddActivityModal from "../../../components/AddActivityModal";
import RegenerateDayModal from "../../../components/RegenerateDayModal";

import {
  getTrip,
  generateItinerary,
  updateActivity,
  regenerateDay,
} from "../../../services/tripService";

export default function TripDetailsPage() {
  const params = useParams();

  const [trip, setTrip] = useState(null);
  const [itinerary, setItinerary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [showRegenerate, setShowRegenerate] = useState(false);
  const [selectedDay, setSelectedDay] = useState(null);

  useEffect(() => {
    loadTrip();
  }, []);

  const loadTrip = async () => {
    try {
      const response = await getTrip(params.tripId);
      setTrip(response.data.trip);
      setItinerary(response.data.itinerary);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async () => {
    const response = await generateItinerary(params.tripId);
    setItinerary(response.data);
  };

  const handleRemove = async (dayNumber, activityIndex) => {
    const response = await updateActivity(params.tripId, dayNumber, {
      action: "remove",
      activityIndex,
    });
    setItinerary(response.data);
  };

  const handleAdd = async (activity) => {
    const response = await updateActivity(params.tripId, selectedDay, {
      action: "add",
      activity,
    });
    setItinerary(response.data);
    setShowAdd(false);
  };

  const handleRegenerate = async (instruction) => {
    const response = await regenerateDay(
      params.tripId,
      selectedDay,
      instruction
    );
    setItinerary(response.data);
    setShowRegenerate(false);
  };

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="page-shell min-h-screen flex items-center justify-center">
          <LoadingSpinner text="Loading trip..." />
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute>
      <div className="page-shell min-h-screen">
        <Navbar />

        <main className="page-content">
          <div className="mb-8">
            <h1 className="heading-page">{trip.destination}</h1>

            <p className="text-muted mt-2">
              {trip.days} days · {trip.budgetType} budget
            </p>
          </div>

          {!itinerary && (
            <div className="card text-center py-10">
              <div className="text-4xl mb-4">🧭</div>

              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Ready to plan?
              </h2>

              <p className="text-muted mb-6 max-w-md mx-auto">
                Generate a full itinerary with hotels, activities, budget
                breakdown and restaurant recommendations.
              </p>

              <button
                onClick={handleGenerate}
                className="btn-primary"
              >
                Generate Itinerary
              </button>
            </div>
          )}

          {itinerary && (
            <>
              <BudgetCard budget={itinerary.budgetBreakdown} />

             {/* Hotels */}
<div className="mt-10">
  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
    Hotels
  </h2>

  <div className="grid md:grid-cols-3 gap-4">
    {itinerary.hotels?.map((hotel, index) => (
      <HotelCard
        key={index}
        hotel={hotel}
        currencySymbol={
          itinerary?.budgetBreakdown?.currencySymbol || "₹"
        }
      />
    ))}
  </div>
</div>

          {/* Restaurants */}
<div className="mt-10">
  <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
    Recommended Restaurants 🍽️
  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
    {itinerary.restaurants?.map((restaurant, index) => (
      <div
        key={index}
        className="card-hover p-5"
      >
        <h3 className="text-xl font-bold text-slate-900">
          {restaurant.name || "Restaurant"}
        </h3>

        <p className="text-sm text-slate-600 mt-2">
          🍴 {restaurant.cuisine || "Local Cuisine"}
        </p>

        <p className="text-sm text-slate-600">
          💰 {restaurant.priceRange || "N/A"}
        </p>

        <p className="text-sm font-medium mt-2">
          ⭐ {restaurant.rating || "N/A"}
        </p>

        <a
          href={restaurant.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block mt-4 text-indigo-600 hover:text-indigo-700 font-medium"
        >
          View on Google Maps →
        </a>
      </div>
    ))}
  </div>
</div>

              {/* Daily Itinerary */}
              <div className="mt-10 space-y-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Daily Itinerary
                </h2>

                {itinerary.days?.map((day) => (
                  <DayCard
                    key={day.day}
                    day={day}
                    onAddActivity={(dayNo) => {
                      setSelectedDay(dayNo);
                      setShowAdd(true);
                    }}
                    onRemoveActivity={handleRemove}
                    onRegenerate={(dayNo) => {
                      setSelectedDay(dayNo);
                      setShowRegenerate(true);
                    }}
                  />
                ))}
              </div>
            </>
          )}

          <AddActivityModal
            isOpen={showAdd}
            onClose={() => setShowAdd(false)}
            onSubmit={handleAdd}
          />

          <RegenerateDayModal
            isOpen={showRegenerate}
            onClose={() => setShowRegenerate(false)}
            onSubmit={handleRegenerate}
          />
        </main>
      </div>
    </ProtectedRoute>
  );
}