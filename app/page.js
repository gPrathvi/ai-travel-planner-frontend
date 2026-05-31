import Link from "next/link";

export default function Home() {
  return (
    <main className="page-shell">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="text-center">
          <span className="badge mb-6">Ai Trip Planner</span>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
            Plan your next adventure
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10 text-balance">
            Generate personalized travel itineraries, budget estimates, and
            hotel recommendations in minutes.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/auth/register" className="btn-primary px-8 py-4">
              Get Started
            </Link>
            <Link href="/auth/login" className="btn-secondary px-8 py-4">
              Login
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-20 sm:mt-24">
          <div className="card-hover">
            <div className="text-3xl mb-3">✈️</div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              AI Itinerary
            </h3>
            <p className="text-muted">
              Generate complete day-by-day travel plans tailored to your
              interests.
            </p>
          </div>

          <div className="card-hover">
            <div className="text-3xl mb-3">💰</div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Budget Estimation
            </h3>
            <p className="text-muted">
              Get estimated costs for flights, accommodation, food, and
              activities.
            </p>
          </div>

          <div className="card-hover">
            <div className="text-3xl mb-3">🏨</div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">
              Hotel Suggestions
            </h3>
            <p className="text-muted">
              Discover budget, mid-range and luxury hotel recommendations.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
