import type { Metadata } from "next";
import Link from "next/link";
import { notFound, site } from "@/content/content";

export const metadata: Metadata = {
  title: "404",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="wrap flex min-h-[100svh] flex-col justify-center py-16">
      <p className="label text-mute">404 / {site.name}</p>
      <h1 className="mt-6 max-w-[14ch] font-display text-section">{notFound.heading}</h1>
      <p className="mt-10">
        <Link href="/" className="btn btn-primary">
          {notFound.back}
        </Link>
      </p>
    </main>
  );
}
