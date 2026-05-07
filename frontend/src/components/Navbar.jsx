import { LayoutDashboard, LogOut, Menu, ShieldCheck, UploadCloud, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import Brand from "./Brand.jsx";
import ThemeToggle from "./ThemeToggle.jsx";

const baseLinks = [
  { to: "/", label: "Home" },
  { to: "/resources", label: "Resources" },
  { to: "/categories", label: "Categories" },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const links = user
    ? [
        ...baseLinks,
        { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
        { to: "/upload", label: "Upload", icon: UploadCloud },
        { to: "/profile", label: "Profile", icon: UserRound },
        ...(user.role === "admin" ? [{ to: "/admin", label: "Admin", icon: ShieldCheck }] : []),
      ]
    : baseLinks;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/80 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Brand />
        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-2 text-sm font-semibold transition ${
                    isActive
                      ? "bg-blue-50 text-brand-600 dark:bg-blue-500/10 dark:text-blue-200"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <ThemeToggle />
          {user ? (
            <div className="hidden items-center gap-3 sm:flex">
              <span className="max-w-[140px] truncate text-sm font-semibold text-slate-700 dark:text-slate-200">
                {user.name}
              </span>
              <button
                type="button"
                onClick={logout}
                className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-950 text-white transition hover:bg-brand-600 dark:bg-white dark:text-slate-950"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="hidden gap-2 sm:flex">
              <Link to="/login" className="secondary-btn px-5 py-2.5">
                Login
              </Link>
              <Link to="/signup" className="primary-btn px-5 py-2.5">
                Sign Up
              </Link>
            </div>
          )}
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 lg:hidden dark:border-white/10 dark:bg-white/5 dark:text-white"
            aria-label="Open menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden dark:border-white/10 dark:bg-slate-950">
          <nav className="grid gap-2">
            {links.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 dark:text-slate-200 dark:hover:bg-white/10"
              >
                {item.label}
              </NavLink>
            ))}
            {user ? (
              <button onClick={logout} className="rounded-2xl px-4 py-3 text-left text-sm font-semibold text-rose-600">
                Logout
              </button>
            ) : (
              <Link to="/login" onClick={() => setOpen(false)} className="rounded-2xl px-4 py-3 text-sm font-semibold text-brand-600">
                Login
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
