import { useEffect, useState } from "react";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "sales";
}

interface Props {
  currentUser: User | null;
  onExportCSV: () => void;
  onLogout: () => void;
}

type Theme = "light" | "dark";

const Navbar = ({ currentUser, onExportCSV, onLogout }: Props) => {
  const firstLetter = currentUser?.name?.charAt(0).toUpperCase() || "U";
  const [theme, setTheme] = useState<Theme>(() =>
    localStorage.getItem("theme") === "dark" ? "dark" : "light"
  );

  const isDark = theme === "dark";

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
    localStorage.setItem("theme", theme);
  }, [isDark, theme]);

  return (
    <nav className="w-full bg-white shadow-sm ring-1 ring-slate-200 transition-colors dark:bg-slate-950 dark:ring-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-sm font-black text-white">
            SL
          </div>
          <div>
            <p className="text-sm font-black tracking-wide text-blue-600">
              Smart Leads CRM
            </p>
            <h1 className="text-xl font-bold text-slate-950 dark:text-white">
            {currentUser?.role === "admin"
              ? "Admin Dashboard"
              : "Sales Dashboard"}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {currentUser?.role === "admin" && (
            <button
              onClick={onExportCSV}
              className="h-10 rounded-lg bg-emerald-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
            >
              Export CSV
            </button>
          )}

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
            title={`Switch to ${isDark ? "light" : "dark"} theme`}
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-700 ring-1 ring-inset ring-slate-200 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-slate-700 dark:hover:bg-slate-800"
          >
            {isDark ? (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2m0 16v2M4 12H2m20 0h-2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3a6.5 6.5 0 0 0 9.8 9.8Z" />
              </svg>
            )}
          </button>

          <div className="flex items-center gap-3 rounded-xl bg-blue-50 px-3 py-2 dark:bg-slate-900">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
              {firstLetter}
            </div>

            <div className="leading-tight">
              <p className="text-sm font-semibold text-slate-950 dark:text-white">
                {currentUser?.name || "User"}
              </p>
              <p className="text-xs capitalize text-slate-500 dark:text-slate-400">
                {currentUser?.role || "user"}
              </p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="h-10 rounded-lg bg-slate-100 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
