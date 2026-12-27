// app/not-found/page.tsx
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-6 text-center">
      <h1 className="text-6xl font-bold text-destructive mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
      <p className="text-muted-foreground max-w-md mb-6">
        Sorry, the page you’re looking for isn’t available on Riz.Net.  
        It may have been moved or is temporarily under maintenance.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link
          href="/"
          className="px-5 py-2.5 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition"
        >
          Back to Home
        </Link>
        <Link
          href="https://wa.me/6282257660240"
          target="_blank"
          rel="noopener noreferrer nofollow"
          className="px-5 py-2.5 border border-primary text-primary rounded-md hover:bg-primary/5 transition"
        >
          Contact Technician on WhatsApp
        </Link>
      </div>
    </div>
  );
}