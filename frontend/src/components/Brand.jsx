import { GraduationCap } from "lucide-react";
import { Link } from "react-router-dom";

const Brand = ({ compact = false }) => (
  <Link to="/" className="flex items-center gap-3">
    <span className="brand-gradient flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-glow">
      <GraduationCap size={26} />
    </span>
    {!compact && (
      <span className="leading-tight">
        <span className="block text-2xl font-black tracking-tight text-slate-950 dark:text-white">
          Campus<span className="text-brand-600">Hub</span>
        </span>
        <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
          Resource Sharing Platform
        </span>
      </span>
    )}
  </Link>
);

export default Brand;
