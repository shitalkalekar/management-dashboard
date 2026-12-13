import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h2 className="text-5xl font-bold text-slate-800">404</h2>
      <p className="mt-2 text-slate-500">This page does not exist.</p>
      <Link
        to="/"
        className="mt-4 inline-block text-indigo-600 hover:underline"
      >
        Back to Dashboard
      </Link>
    </div>
  );
}
