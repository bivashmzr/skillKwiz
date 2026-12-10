import { useState } from "react";
import loginShowcaseImg from "../assets/images/homepage/login_side.png"; // <-- Update path to your downloaded image

export default function Logincard({ onSignIn, onForgotPassword }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSignIn) {
      onSignIn({ email, password, rememberMe });
    }
  };

  return (
    <section className="flex min-h-[540px] w-full items-center justify-center bg-[#050E24] px-4 py-14 font-sans">
      {/* Main Split Card Container */}
      <div className="grid w-full max-w-[920px] grid-cols-1 overflow-hidden rounded-xl shadow-2xl md:grid-cols-2">
        {/* =========================================================
            LEFT PANEL: Image Showcase
           ========================================================= */}
        <div className="flex items-center justify-center bg-white p-6 sm:p-10">
          <img
            src={loginShowcaseImg}
            alt="SkillKwiz Skill Assessment Illustration"
            className="h-auto max-h-[380px] w-full object-contain"
          />
        </div>

        {/* =========================================================
            RIGHT PANEL: Royal Blue Sign-In Form
           ========================================================= */}
        <div className="flex flex-col justify-center bg-[#004792] px-8 py-12 text-white sm:px-12">
          <h3 className="mb-6 text-xl font-bold tracking-tight sm:text-2xl">
            Sign in to Skill Kwiz
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Input */}
            <div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="w-full rounded-md bg-[#E2E5E9] px-4 py-3 text-sm text-slate-900 placeholder-slate-500 outline-none transition focus:ring-2 focus:ring-sky-300"
              />
            </div>

            {/* Password Input */}
            <div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full rounded-md bg-[#E2E5E9] px-4 py-3 text-sm text-slate-900 placeholder-slate-500 outline-none transition focus:ring-2 focus:ring-sky-300"
              />
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div className="flex items-center justify-between pt-0.5 text-xs sm:text-sm">
              <label className="flex cursor-pointer items-center gap-2 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-4 w-4 rounded border-white/40 bg-white accent-[#F4435C] cursor-pointer"
                />
                <span className="text-white/95">Remember me</span>
              </label>

              <button
                type="button"
                onClick={onForgotPassword}
                className="text-white/95 transition hover:text-white hover:underline cursor-pointer"
              >
                Forget Password?
              </button>
            </div>

            {/* Coral Sign In Button */}
            <button
              type="submit"
              className="mt-2 w-full rounded-md bg-[#F4435C] py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#e1364e] active:scale-[0.99] cursor-pointer"
            >
              Sign In
            </button>
          </form>

          {/* Divider: — Or Login with — */}
          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/90 sm:text-sm">
            <span className="h-[1px] w-4 bg-white/70" />
            <span>Or Login with</span>
            <span className="h-[1px] w-4 bg-white/70" />
          </div>

          {/* Circular Social Login Buttons */}
          <div className="mt-4 flex items-center justify-center gap-3.5">
            {/* Google Circle */}
            <button
              type="button"
              aria-label="Login with Google"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#F4435C] shadow-sm transition hover:scale-105 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z" />
              </svg>
            </button>

            {/* Apple Circle */}
            <button
              type="button"
              aria-label="Login with Apple"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-900 shadow-sm transition hover:scale-105 cursor-pointer"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-.15 1.85-1.02 2.96 1.07.08 2.17-.53 2.84-1.34z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
