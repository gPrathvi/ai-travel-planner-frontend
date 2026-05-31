"use client";

export default function HotelCard({
  hotel,
  currencySymbol = "₹",
}) {
  if (!hotel) return null;

  return (
    <div className="card-hover">
      <div className="flex justify-between items-start gap-2 mb-3">
        <h3 className="text-xl font-bold text-slate-900">
          {hotel.name}
        </h3>

        <span className="badge capitalize shrink-0">
          {hotel.tier}
        </span>
      </div>

      <div className="space-y-2 text-slate-700">
        <p>
          ⭐ {hotel.rating}
        </p>

        <p className="font-medium text-indigo-700">
          💰 {currencySymbol}
          {hotel.pricePerNight}/night
        </p>

        <p className="text-muted">
          {hotel.highlight}
        </p>
      </div>
    </div>
  );
}