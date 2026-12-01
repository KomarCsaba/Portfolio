import Link from "next/link";
import "@/styles/globals.css";

// Nyelvi előtag nélküli, a proxy által sem kezelt útvonalak tartalék 404-oldala.
export default function RootNotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-dvh items-center justify-center">
        <main className="px-6 text-center">
          <p className="eyebrow mb-4">404</p>
          <h1 className="text-3xl font-semibold">Page not found · Az oldal nem található</h1>
          <p className="mt-6 text-muted">
            <Link className="link-underline" href="/en">
              English
            </Link>{" "}
            ·{" "}
            <Link className="link-underline" href="/hu">
              Magyar
            </Link>
          </p>
        </main>
      </body>
    </html>
  );
}
