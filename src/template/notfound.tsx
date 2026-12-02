import { Link } from "react-router";

export default function NotFound() {
  return (
    <main className="flex min-h-[80vh] flex-col items-center justify-center gap-6 px-6 text-center text-white">
      <div className="relative flex size-56 items-center justify-center">
        {/* orbite + petite planète */}
        <div className="absolute inset-0 animate-[spin_8s_linear_infinite] rounded-full border border-white/20 motion-reduce:animate-none">
          <span className="absolute -top-2 left-1/2 size-4 -translate-x-1/2 rounded-full bg-white shadow-[0_0_20px_white]" />
        </div>

        <span
          aria-hidden="true"
          className="animate-pulse text-9xl drop-shadow-[0_0_30px_rgba(255,255,255,0.7)] motion-reduce:animate-none"
        >
          Ω
        </span>
      </div>

      <h1 className="text-4xl uppercase tracking-[0.3em]">404</h1>
      <p className="max-w-sm text-white/70">
        Lost in space. This page drifted beyond the last orbit.
      </p>

      <Link
        to="/"
        className="rounded-full border border-white/30 px-8 py-3 uppercase tracking-widest transition hover:bg-white hover:text-black"
      >
        Back home
      </Link>
    </main>
  );
}
