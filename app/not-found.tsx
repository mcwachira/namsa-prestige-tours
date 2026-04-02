import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="min-h-screen flex items-center justify-center"
      aria-label="Page not found"
    >
      <div className="container mx-auto text-center py-20">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-8">
          <Compass className="h-10 w-10 text-primary" aria-hidden="true" />
        </div>
        <h1 className="text-6xl md:text-8xl font-heading font-bold text-gradient-gold mb-4">
          404
        </h1>
        <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4">
          This trail ends here
        </h2>
        <p className="text-muted-foreground max-w-sm mx-auto mb-8">
          The page you're looking for has wandered off the savanna. Let's get
          you back on track.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:bg-yellow-500 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border-2 border-primary text-primary font-semibold text-sm hover:bg-primary hover:text-primary-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            Explore Tours
          </Link>
        </div>
      </div>
    </main>
  );
}