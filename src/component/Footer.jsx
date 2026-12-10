export default function Footer() {
  return (
    <footer className="w-full bg-[#003B8E] text-white font-sans">
      {/* Main 3-Column Content Area */}
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:justify-items-center">
          {/* Column 1: About Us */}
          <div className="w-full max-w-xs md:justify-self-start">
            <h3 className="mb-5 text-lg font-bold tracking-tight">About Us</h3>
            <p className="text-sm leading-relaxed text-white/90">
              SkillKwiz is at the forefront of transforming recruitment with
              innovative assessment solutions and best-in-class support.
            </p>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/95">
              <a
                href="#contact"
                className="transition hover:text-sky-200 hover:underline"
              >
                Contact
              </a>
              <span className="text-white/50">|</span>
              <a
                href="#sales"
                className="transition hover:text-sky-200 hover:underline"
              >
                Sales
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="w-full max-w-[180px]">
            <h3 className="mb-5 text-lg font-bold tracking-tight">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-white/90">
              <li>
                <a href="#home" className="transition hover:text-sky-200">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition hover:text-sky-200">
                  About Us
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-sky-200">
                  Services
                </a>
              </li>
              <li>
                <a href="#resources" className="transition hover:text-sky-200">
                  Resources
                </a>
              </li>
              <li>
                <a href="#investors" className="transition hover:text-sky-200">
                  Investors
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="w-full max-w-xs md:justify-self-end">
            <h3 className="mb-5 text-lg font-bold tracking-tight">
              Contact Info
            </h3>
            <div className="space-y-3 text-sm leading-relaxed text-white/90">
              <p>
                Address: 5th Block,
                <br />
                Jayanagar, Bangalore 560041
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:info@skillkwiz.com"
                  className="transition hover:text-sky-200 hover:underline"
                >
                  info@skillkwiz.com
                </a>
              </p>
              <p>
                Phone:{" "}
                <a
                  href="tel:+919740377330"
                  className="transition hover:text-sky-200 hover:underline"
                >
                  +91-9740377330
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-blue-400/35 py-5 text-center text-sm text-white/95">
        Copyright © 2025
      </div>
    </footer>
  );
}
