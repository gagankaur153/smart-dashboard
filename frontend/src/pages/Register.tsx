import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/getErrorMessage";

const inputClass =
  "mt-2 h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-100";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"sales" | "admin">("sales");
  const [loading, setLoading] = useState(false);

  const submitHandler = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      await api.post("/auth/register", {
        name,
        email,
        password,
        role
      });

      toast.success("Registration successful");
      navigate("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Registration failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 px-4 py-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-10 lg:grid-cols-2">

        {/* LEFT SECTION */}

        <section className="hidden lg:flex items-center justify-center">
          <div className="relative overflow-hidden rounded-[32px] border border-slate-200 bg-white p-10 shadow-2xl">

            <div className="absolute -top-16 -right-16 h-52 w-52 rounded-full bg-blue-200 blur-3xl opacity-40"></div>

            <div className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-indigo-200 blur-3xl opacity-40"></div>

            <div className="relative z-10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                Smart Leads CRM
              </p>

              <h1 className="mt-5 max-w-xl text-5xl font-bold leading-tight text-slate-950">
                Create your smarter lead management workspace.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-slate-600">
                Manage leads, organize opportunities, track sales activity,
                and streamline your CRM workflow with a modern dashboard.
              </p>

              <div className="mt-10 grid grid-cols-3 gap-4">

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-3xl font-bold text-slate-950">CRUD</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Lead Management
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-3xl font-bold text-slate-950">RBAC</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Secure Roles
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-3xl font-bold text-slate-950">CSV</p>
                  <p className="mt-1 text-sm text-slate-500">
                    Export Ready
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* RIGHT FORM */}

        <form
          onSubmit={submitHandler}
          className="mx-auto w-full max-w-md rounded-3xl border border-slate-200 bg-white/90 p-8 shadow-xl backdrop-blur"
        >
          <div className="mb-7">
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-600">
              Get Started
            </p>

            <h2 className="mt-2 text-3xl font-bold text-slate-950">
              Register
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create your Smart Leads account.
            </p>
          </div>

          <label className="block text-sm font-semibold text-slate-700">
            Full Name

            <input
              type="text"
              required
              placeholder="Enter your name"
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold text-slate-700">
            Email Address

            <input
              type="email"
              placeholder="you@example.com"
              className={inputClass}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold text-slate-700">
            Password

            <input
              type="password"
              required
              placeholder="Create your password"
              className={inputClass}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <label className="mt-4 block text-sm font-semibold text-slate-700">
            Role

            <select
              className={inputClass}
              value={role}
              onChange={(e) => setRole(e.target.value as "sales" | "admin")}
            >
              <option value="sales">Sales User</option>
              <option value="admin">Admin</option>
            </select>
          </label>

          <button
            disabled={loading}
            className="mt-7 h-11 w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:from-blue-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Registering..." : "Register"}
          </button>

          <p className="mt-6 text-center text-sm text-slate-500">
            Already have an account?{" "}

            <Link
              to="/"
              className="font-semibold text-blue-600 hover:underline"
            >
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
