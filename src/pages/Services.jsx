import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Mail, Lock, Eye, EyeOff, User, CheckCircle2 } from "lucide-react";
import {
  loginUser,
  registerUser,
  fetchCurrentUser,
  clearAuthMessages,
} from "../store/slices/authSlice";
import EmployeeRegistrationForm from "../component/services/EmployeeRegistrationForm";
import EmployerRegistrationForm from "../component/services/EmployerRegistrationForm";
import EmployerDashboard from "../component/services/EmployerDashboard";
import ScheduleAssessmentView from "../component/services/ScheduleAssessmentView";

export default function ServiceLoginPage() {
  const dispatch = useDispatch();
  const { user, isAuthenticated, loading, error } = useSelector(
    (state) => state.auth,
  );

  const [authMode, setAuthMode] = useState("login"); // "login" | "signup"
  const [role, setRole] = useState("employee"); // "employee" | "employer"
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // Controls the post-registration success screen before entering the dashboard
  const [showSuccessScreen, setShowSuccessScreen] = useState(false);

  // Restore session if accessToken exists in localStorage
  useEffect(() => {
    if (localStorage.getItem("accessToken") && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, user]);

  const handleToggleAuthMode = (mode) => {
    dispatch(clearAuthMessages());
    setAuthMode(mode);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (authMode === "login") {
      await dispatch(loginUser({ role, email, password }));
    } else {
      await dispatch(registerUser({ role, email, password }));
    }
  };

  // Determine which screen to render when authenticated
  const renderAuthenticatedView = () => {
    // Step 2: Profile not yet completed -> show Employee or Employer Registration
    if (user && !user.isProfileCompleted && !showSuccessScreen) {
      return user.role === "employer" ? (
        <EmployerRegistrationForm
          onSuccess={() => setShowSuccessScreen(true)}
        />
      ) : (
        <EmployeeRegistrationForm
          onSuccess={() => setShowSuccessScreen(true)}
        />
      );
    }

    // Step 3: Registration Successful confirmation screen
    if (showSuccessScreen) {
      return (
        <div className="w-full max-w-2xl rounded-xl border border-white/15 bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] px-8 py-14 text-center shadow-2xl">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20">
            <CheckCircle2 className="h-10 w-10 text-emerald-400" />
          </div>
          <h2 className="mt-5 text-3xl font-bold text-white">
            Registration Successful!
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-slate-200">
            Your {user?.role} account has been created successfully. You can now
            access all {user?.role} features.
          </p>
          <button
            type="button"
            onClick={() => setShowSuccessScreen(false)}
            className="mt-7 cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] px-8 py-3 text-sm font-semibold text-white shadow-lg transition hover:brightness-110"
          >
            Continue to Profile
          </button>
        </div>
      );
    }

    // Step 4: Role-Based Main Portal
    return user?.role === "employer" ? (
      <EmployerDashboard />
    ) : (
      <ScheduleAssessmentView />
    );
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#09132B] px-4 py-12 font-sans text-white">
      {isAuthenticated && user ? (
        renderAuthenticatedView()
      ) : (
        /* =========================================================
           STEP 1: LOGIN OR SIGN UP CARD (Role + Email + Password)
           ========================================================= */
        <div className="w-full max-w-[460px] rounded-xl border border-white/10 bg-gradient-to-br from-[#2B4375] via-[#47597E] to-[#747F95] p-8 shadow-2xl sm:px-10 sm:py-10">
          {/* Header */}
          <div className="text-center">
            <h1 className="text-3xl font-bold tracking-tight text-white">
              {authMode === "login" ? "Login" : "Sign Up"}
            </h1>
            <p className="mt-2 text-sm text-slate-200/90">
              {authMode === "login"
                ? "Sign in to access your account"
                : "Create your account to get started"}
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

          {error && (
            <div className="mt-5 rounded-md border border-rose-400/50 bg-rose-500/20 px-4 py-2.5 text-xs text-rose-100">
              {error}
            </div>
          )}

          {/* Form */}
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
                  minLength={6}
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

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full cursor-pointer rounded-md bg-gradient-to-r from-[#45C4B0] to-[#3B9A9C] py-3 text-sm font-semibold text-white shadow-lg transition duration-200 hover:brightness-110 active:scale-[0.99] disabled:opacity-60"
            >
              {loading
                ? "Please wait..."
                : authMode === "login"
                  ? "Login"
                  : "Continue"}
            </button>
          </form>

          {/* Toggle Login <-> Sign Up */}
          <p className="mt-6 text-center text-sm text-slate-200">
            {authMode === "login" ? (
              <>
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={() => handleToggleAuthMode("signup")}
                  className="cursor-pointer font-medium text-[#60A5FA] transition hover:text-sky-300 hover:underline"
                >
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  type="button"
                  onClick={() => handleToggleAuthMode("login")}
                  className="cursor-pointer font-medium text-[#60A5FA] transition hover:text-sky-300 hover:underline"
                >
                  Login
                </button>
              </>
            )}
          </p>
        </div>
      )}
    </div>
  );
}
