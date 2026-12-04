import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-[radial-gradient(ellipse_at_50%_0%,#0d2448_0%,#030814_60%)] px-6 text-center">
      <div>
        <p className="hud text-cyan">Error 404 · room not found</p>
        <h1 className="mt-4 font-display text-5xl font-semibold tracking-tight">This corridor is empty.</h1>
        <p className="mt-4 text-mist">The page you were looking for doesn&apos;t exist.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-[15px] font-medium text-abyss hover:bg-cyan">
          Return to the entrance
        </Link>
      </div>
    </main>
  );
}
