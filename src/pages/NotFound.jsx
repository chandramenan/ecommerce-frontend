import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="font-display text-7xl font-bold text-marigold-500">404</p>
      <h1 className="mt-2 font-display text-2xl text-ink-700">Page not found</h1>
      <p className="mt-2 text-sm text-ink-400">The page you're looking for doesn't exist or has moved.</p>
      <Link to="/" className="btn-accent mt-6">Back to home</Link>
    </div>
  );
}
