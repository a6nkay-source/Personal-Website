import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-items-center bg-paper px-6 text-center">
      <div>
        <p className="label text-blue">404 · Room not found</p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-ink">This corridor is empty.</h1>
        <p className="mt-4 text-slate">The page you were looking for doesn&apos;t exist.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-navy px-6 py-3 text-[15px] font-medium text-white hover:bg-ink">
          Back to the entrance
        </Link>
      </div>
    </main>
  );
}
