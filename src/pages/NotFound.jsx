import { ArrowLeft, Home } from "lucide-react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container-app flex min-h-[75vh] flex-col items-center justify-center pb-20 pt-32 text-center">
      <p className="eyebrow">404 Error</p>
      <h1 className="mt-4 text-4xl font-semibold sm:text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-base leading-7 text-ink/65">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <Link to="/" className="btn-primary">
          <Home size={16} />
          Go to Homepage
        </Link>
        <Link to="/products" className="btn-secondary">
          <ArrowLeft size={16} />
          Browse products
        </Link>
      </div>
    </main>
  );
}
