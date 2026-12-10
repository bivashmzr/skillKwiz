import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User } from "lucide-react";
import Navbar from "../component/Navbar";

export default function ServiceLoginPage({
  onLogin,
  onForgotPassword,
  onSignUp,
}) {
  const [role, setRole] = useState("employee"); // "employee" | "employer"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLogin) {
      onLogin({ role, email, password });
    }
  };

  return (
    <>
      <Navbar />
      <div className="flex min-h-screen w-full items-center justify-center bg-[#09132B] px-4 py-12 font-sans text-white">
        {/* =========================================================
          CENTERED LOGIN CARD
         ========================================================= */}
        <div className="w-full max-w-[460px] rounded-xl border border-white/10 bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-8 shadow-2xl sm:px-10 sm:py-10">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              Login
            </h1>
            <p className="mt-2 text-sm text-slate-200/90">
              Sign in to access your account
            </p>
          </div>

          {/* Role Toggle: Employee vs Employer */}
          <div className="mt-7 grid grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => setRole("employee")}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-all duration-200 ${
                role === "employee"
                  ? "bg-[#2F7CF6] text-white shadow-md"
                  : "bg-[#5D6674]/90 text-white/90 hover:bg-[#5D6674]"
              }`}
            >
              <User className="h-4 w-4 fill-indigo-950 text-indigo-950" />
              <span>Employee</span>
            </button>

            <button
              type="button"
              onClick={() => setRole("employer")}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-md py-2.5 text-sm font-medium transition-all duration-200 ${
                role === "employer"
                  ? "bg-[#2F7CF6] text-white shadow-md"
                  : "bg-[#5D6674]/90 text-white/90 hover:bg-[#5D6674]"
              }`}
            >
              <User className="h-4 w-4 fill-indigo-950 text-indigo-950" />
              <span>Employer</span>
            </button>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="service-email"
                className="mb-2 block text-sm font-medium text-white"
              >
                Email
              </label>
              <div className="relative flex items-center">
                <Mail className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="service-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-md bg-[#3A3C40] py-3 pl-10 pr-4 text-sm text-white placeholder-slate-400 outline-none ring-1 ring-white/5 transition focus:ring-2 focus:ring-sky-400"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="service-password"
                className="mb-2 block text-sm font-medium text-white"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" />
                <input
                  id="service-password"
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-md bg-[#3A3C40] py-3 pl-10 pr-11 text-sm text-white placeholder-slate-400 outline-none ring-1 ring-white/5 transition focus:ring-2 focus:ring-sky-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-3.5 cursor-pointer text-slate-300 transition hover:text-white"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password Link */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={onForgotPassword}
                className="cursor-pointer text-xs font-medium text-[#60A5FA] transition hover:text-sky-300 hover:underline"
              >
                Forgot Password?
              </button>
            </div>

            {/* Gradient Teal Login Submit Button */}
            <button
              type="submit"
              className="w-full cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:brightness-110 active:scale-[0.99]"
            >
              Login
            </button>
          </form>

          {/* Sign Up Footer */}
          <p className="mt-6 text-center text-sm text-slate-200">
            Don&apos;t have an account?{" "}
            <button
              type="button"
              onClick={onSignUp}
              className="cursor-pointer font-medium text-[#60A5FA] transition hover:text-sky-300 hover:underline"
            >
              Sign Up
            </button>
          </p>
        </div>
      </div>
    </>
  );
}
