import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo_1.png";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar({ activePath }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Automatically detects current page URL if activePath prop isn't passed
  const currentPath =
    activePath ||
    (typeof window !== "undefined" ? window.location.pathname : "/");

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 font-sans">
      {/* Lighter Distinct Blue Full Navbar Pill */}
      <nav className="mx-auto w-full max-w-4xl rounded-b-[28px] border-x border-b border-white/25 bg-[#4A7BB0] px-6 py-3.5 text-white shadow-[0_12px_30px_rgba(30,64,110,0.28)] backdrop-blur-md sm:px-10 sm:py-4">
        <div className="flex items-center justify-between md:justify-center md:gap-12">
          {/* Unchanged White Logo Badge */}
          <a
            href="/"
            className="flex shrink-0 items-center rounded-xl px-3.5 py-1.5 justify-center transition-transform duration-300 hover:scale-105"
          >
            <img
              src={logo}
              alt="SkillKwiz"
              className="h-9 w-auto object-contain sm:h-10"
            />
          </a>

          {/* Desktop Nav Links with Working Hover & Active Animation */}
          <div className="hidden items-center gap-7 md:flex lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive =
                currentPath.toLowerCase() === link.href.toLowerCase();

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className={`group relative py-1.5 text-[15px] font-semibold tracking-wide transition-all duration-300 hover:-translate-y-0.5 ${
                    isActive
                      ? "text-[#FACC15]"
                      : "text-white hover:text-[#FACC15]"
                  }`}
                >
                  {link.label}

                  {/* Smooth Center-Out Underline Animation on Hover & Active */}
                  <span
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-center rounded-full bg-[#FACC15] transition-transform duration-300 ease-out ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              );
            })}
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="rounded-xl border border-white/25 bg-white/10 p-2 text-white transition hover:bg-white/20 md:hidden cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="mt-3.5 flex flex-col gap-1.5 border-t border-white/20 pt-3.5 pb-1 md:hidden">
            {NAV_LINKS.map((link) => {
              const isActive =
                currentPath.toLowerCase() === link.href.toLowerCase();

              return (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-4 py-2.5 text-center text-base font-semibold transition-all duration-200 ${
                    isActive
                      ? "bg-white/20 text-[#FACC15]"
                      : "text-white hover:bg-white/15 hover:text-[#FACC15]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}