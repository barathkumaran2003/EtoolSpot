import { Link } from "wouter";
import { FileQuestion } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center glass bg-background">
      <div className="text-center space-y-6">
        <div className="w-24 h-24 bg-card rounded-2xl flex items-center justify-center mx-auto border border-white/10 shadow-2xl">
          <FileQuestion className="w-12 h-12 text-primary" />
        </div>
        <div>
          <h1 className="text-4xl font-bold mb-2">404 - Page Not Found</h1>
          <p className="text-muted-foreground text-lg max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved.
          </p>
        </div>
        <Link href="/">
          <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-xl font-semibold shadow-lg shadow-primary/25 transition-all">
            Return to Dashboard
          </button>
        </Link>
      </div>
    </div>
  );
}
