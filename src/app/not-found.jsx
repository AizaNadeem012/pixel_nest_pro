import Link from "next/link";
import { Syne } from "next/font/google";

const syne = Syne({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export default function NotFound() {
  return (
    <main className={`${syne.className} mx-auto max-w-3xl px-6 py-24 text-center`}>
      <h1 className="text-5xl font-semibold text-white">404</h1>
      <p className="mt-4 text-white/70">
        Page not found. Let&apos;s get you back home.
      </p>
      <Link
        href="/"
        className="inline-flex mt-6 rounded-full bg-white text-black px-5 py-2 font-medium"
      >
        Go Home
      </Link>
    </main>
  );
}
