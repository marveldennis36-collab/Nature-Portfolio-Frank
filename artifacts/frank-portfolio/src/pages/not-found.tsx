import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center justify-center bg-background px-4">
      <div className="max-w-md text-center space-y-8 fade-in-up">
        <h1 className="text-4xl md:text-6xl font-serif text-foreground">
          Lost the trail.
        </h1>
        <p className="text-muted-foreground text-lg font-light leading-relaxed">
          The path you are looking for has overgrown, or perhaps it never existed.
          Take a breath, and return to the main route.
        </p>
        <div className="pt-8">
          <Link href="/" className="inline-flex items-center gap-3 text-sm tracking-widest uppercase hover:text-accent transition-colors duration-300 pb-1 border-b border-transparent hover:border-accent">
            <span>Return to Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
