
import { Mountain, Compass } from "lucide-react";

export default function HomePage() {
  return (
    <section className="flex min-h-screen items-center justify-center bg-forest px-6 text-ivory">
      <div className="mx-auto max-w-3xl text-center">

        <Mountain
          size={72}
          strokeWidth={1.2}
          className="mx-auto mb-8 text-gold"
        />

        <p className="mb-5 text-xs font-medium uppercase tracking-[0.35em] text-gold">
          Tours &amp; Travel
        </p>

        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          Nosowild
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-ivory/75">
          Discover. Explore. Experience.
        </p>

        <div className="mx-auto my-10 h-px w-20 bg-gold" />

        <Compass
          size={28}
          strokeWidth={1.5}
          className="mx-auto mb-4 text-gold"
        />

        <h2 className="text-2xl sm:text-3xl">
          We are planning a fantastic trip for you.
        </h2>

        <p className="mt-4 text-sm text-ivory/60">
          Your next adventure awaits.
        </p>

      </div>
    </section>
  );
}

