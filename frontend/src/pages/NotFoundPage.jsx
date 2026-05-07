import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div className="flex min-h-[calc(100vh-96px)] items-center justify-center px-6 py-12">
      <div className="glass-card max-w-2xl rounded-[2rem] border border-white/10 bg-slate-950/80 p-12 text-center shadow-glass">
        <p className="text-sm uppercase tracking-[0.35em] text-violet-300">
          404 error
        </p>
        <h1 className="mt-6 text-6xl font-semibold text-white">Page missing</h1>
        <p className="mt-4 max-w-xl mx-auto text-slate-400">
          The route you tried to reach is not available yet. Return to the
          CampusHub dashboard or explore the resource library.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 px-8 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-90"
          >
            Home
          </Link>
          <Link
            to="/resources"
            className="rounded-full border border-white/10 px-8 py-3 text-sm text-white transition hover:bg-white/10"
          >
            Browse resources
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
