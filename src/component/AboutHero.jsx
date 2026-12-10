// import React from "react";
import bgVideo from "../assets/images/homepage/banner_video.mp4"; // <-- Update path to your video file
import eyeGif from "../assets/images/aboutpage/eye.gif";
import targetGif from "../assets/images/aboutpage/mission.gif";
import purposeGif from "../assets/images/aboutpage/purpose.gif";
import img0 from "../assets/images/aboutpage/about_who_we_are-0.png";
import img1 from "../assets/images/aboutpage/about_who_we_are-1.png";
import img2 from "../assets/images/aboutpage/about_who_we_are-2.png";
import ceoImg from "../assets/images/aboutpage/Venugopal.png";
import { useState } from "react";

const ITEMS = [
  {
    id: "vision",
    title: "OUR VISION",
    icon: eyeGif,
    alt: "Our Vision",
    description:
      "To become the global standard in verified skill assessments, empowering organizations to build high-performing teams through objective, data-driven talent insights.",
  },
  {
    id: "mission",
    title: "OUR MISSION",
    icon: targetGif,
    alt: "Our Mission",
    description:
      "To bridge the gap between talent and opportunity by delivering secure, accurate, and accessible skill evaluations that eliminate hiring bias and accelerate recruitment.",
  },
  {
    id: "purpose",
    title: "OUR PURPOSE",
    icon: purposeGif,
    alt: "Our Purpose",
    description:
      "To help every professional showcase their true capabilities while enabling businesses to hire with complete confidence, integrity, and precision.",
  },
];
const COLLAGE_IMAGES = [
  {
    id: 0,
    src: img0,
    alt: "Team collaboration 1",
    offsetClass: "-translate-y-4 hover:-translate-y-6",
  },
  {
    id: 1,
    src: img1,
    alt: "Team collaboration 2",
    offsetClass: "translate-y-4 hover:translate-y-2",
  },
  {
    id: 2,
    src: img2,
    alt: "Team collaboration 3",
    offsetClass: "-translate-y-4 hover:-translate-y-6",
  },
];
export default function AboutHero({ onSignUp }) {
  const [activeCard, setActiveCard] = useState(null);
  return (
    <>
      <section className="relative flex min-h-[360px] w-full items-center justify-center overflow-hidden bg-[#061844] px-4 py-20 text-center font-sans sm:min-h-[420px]">
        {/* 1. Background Video Layer */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        >
          <source src={bgVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* 2. Dark Blue Tint Overlay (keeps white text readable over the video) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#061844]/65"
        />

        {/* 3. Foreground Content */}
        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="text-3xl font-extrabold uppercase tracking-wide text-white sm:text-4xl md:text-5xl">
            ELEVATE YOUR BUSINESS
          </h1>

          <p className="mx-auto mt-4 max-w-3xl text-xs leading-relaxed text-white/95 sm:text-sm md:text-base">
            Skill Assessments Done With The Utmost Knowledge, Integrity, Trust,
            Respect And Security. Our Objective Is To Provide You With Accurate
            Insights Into The Skill Levels Of Your Current And Prospective
            Workforce.
          </p>

          <div className="mt-8">
            <button
              type="button"
              onClick={onSignUp}
              className="rounded-md bg-[#F4435C] px-7 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-[#e1364e] hover:shadow-lg active:scale-95 cursor-pointer"
            >
              Sign Up
            </button>
          </div>
        </div>
      </section>
      <section className="w-full bg-slate-100/90 px-4 py-16 font-sans sm:px-6 lg:px-8">
  <div className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-8 md:grid-cols-3">
    {ITEMS.map((item) => {
      const isActive = activeCard === item.id;

      return (
        <div
          key={item.id}
          onClick={() => setActiveCard(isActive ? null : item.id)}
          className={`group relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border border-slate-200/90 bg-white p-8 text-center shadow-[0_12px_32px_rgba(15,23,42,0.10)] transition-all duration-500 ease-out hover:-translate-y-2 hover:border-[#00418d] hover:bg-[#00418d] hover:shadow-[0_20px_40px_rgba(0,65,141,0.28)] ${
            isActive
              ? "-translate-y-2 border-[#00418d] bg-[#00418d] shadow-[0_20px_40px_rgba(0,65,141,0.28)]"
              : ""
          }`}
        >
          {/* Top Animated Accent Line */}
          <span
            className={`absolute inset-x-0 top-0 h-1 origin-center bg-gradient-to-r from-sky-400 via-blue-300 to-rose-400 transition-transform duration-500 ${
              isActive
                ? "scale-x-100"
                : "scale-x-0 group-hover:scale-x-100"
            }`}
          />

          {/* Icon Container (keeps GIF/PNG crisp on both white and dark blue) */}
          <div
            className={`mb-5 flex h-28 w-28 items-center justify-center rounded-2xl transition-all duration-500 ${
              isActive
                ? "scale-105 bg-white shadow-md"
                : "bg-transparent group-hover:scale-105 group-hover:bg-white group-hover:shadow-md"
            }`}
          >
            <img
              src={item.icon}
              alt={item.alt}
              loading="lazy"
              className="h-24 w-24 object-contain"
            />
          </div>

          {/* Card Heading */}
          <h3
            className={`text-base font-bold tracking-wider transition-colors duration-300 sm:text-lg ${
              isActive
                ? "text-white"
                : "text-[#272727] group-hover:text-white"
            }`}
          >
            {item.title}
          </h3>

          {/* Subtle Divider Bar */}
          <div
            className={`mt-2.5 h-0.5 rounded-full transition-all duration-500 ${
              isActive
                ? "w-12 bg-sky-300"
                : "w-0 bg-sky-300 group-hover:w-12"
            }`}
          />

          {/* Smooth Expanding Description (CSS Grid Row Transition) */}
          <div
            className={`grid transition-all duration-500 ease-out ${
              isActive
                ? "mt-4 grid-rows-[1fr] opacity-100"
                : "mt-0 grid-rows-[0fr] opacity-0 group-hover:mt-4 group-hover:grid-rows-[1fr] group-hover:opacity-100"
            }`}
          >
            <div className="overflow-hidden">
              <p className="text-sm leading-relaxed text-blue-50/95">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      );
    })}
  </div>
</section>
      <section className="w-full bg-white py-5 font-sans">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center gap-12 md:flex-row">
            {/* =========================================================
              LEFT COLUMN: Heading & Brand Story
             ========================================================= */}
            <div className="w-full md:w-1/2">
              {/* Subtle Accent Pill */}
              <span className="inline-block rounded-full bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#00418d]">
                About SkillKwiz
              </span>

              <h2 className="mt-3 mb-5 text-3xl font-bold tracking-tight text-[#00418d] md:text-4xl">
                Who We Are ?
              </h2>

              <p className="mb-5 text-base font-medium leading-relaxed text-[#272727]">
                We are a next-generation skill assessment platform built to help
                modern organizations evaluate talent with speed, accuracy, and
                complete integrity.
              </p>

              {/* Highlighted Purpose Callout */}
              <div className="mb-5 border-l-4 border-[#00418d] bg-slate-50 py-2.5 pl-4 pr-3">
                <p className="text-sm leading-relaxed text-[#272727]">
                  "SkillKwiz has a single purpose and that is to create
                  stakeholder value through transparent, data-backed talent
                  intelligence."
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">
                By combining a comprehensive library of domain-specific
                assessments with secure, biometric-verified testing
                environments, we empower recruiters and enterprises to make
                confident, bias-free hiring decisions every single time.
              </p>
            </div>

            {/* =========================================================
              RIGHT COLUMN: Larger Staggered 3-Panel Visual Collage
             ========================================================= */}
            <div className="relative flex w-full items-center justify-center gap-4 sm:gap-5 md:w-1/2 py-8">
              {/* Soft Decorative Glow Behind Images */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-80 w-80 rounded-full bg-blue-100/70 blur-3xl"
              />

              {COLLAGE_IMAGES.map((item) => (
                <div
                  key={item.id}
                  className={`relative z-10 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-lg transition-all duration-500 ease-out hover:shadow-xl ${item.offsetClass}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    loading="lazy"
                    className="h-64 w-32 object-cover sm:h-72 sm:w-40 md:h-80 md:w-44 transition-transform duration-500 hover:scale-105"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="w-full bg-white py-14 font-sans">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:gap-10">
            {/* =========================================================
              LEFT COLUMN: Framed Portrait Card with Red Border & Label
             ========================================================= */}
            <div className="w-full max-w-[340px] shrink-0 bg-[#F43B56] p-3.5 pb-4 text-center shadow-sm">
              <div className="overflow-hidden bg-slate-100">
                <img
                  src={ceoImg}
                  alt="Venugopal B A - CEO of SkillKwiz"
                  loading="lazy"
                  className="h-auto w-full object-cover"
                />
              </div>

              <p className="mt-3.5 text-lg font-bold tracking-wide text-white">
                CEO
              </p>
            </div>

            {/* =========================================================
              RIGHT COLUMN: Biography Paragraphs
             ========================================================= */}
            <div className="w-full flex-1 space-y-6 pt-1 text-[16px] leading-relaxed text-[#272727] sm:text-base">
              <p>
                Venugopal B A, a veteran leader in the IT industry with
                experience spanning 24 years in senior leadership roles, has
                chosen to take on the mantle of leading SkillKwiz. His
                understanding of one of the key challenges faced by the services
                sector gave birth to the vision that is SkillKwiz today.
              </p>

              <p>
                With a rich background in the technology industry, he aims to
                establish SkillKwiz as an AI first and foremost company. He is
                poised to take SkillKwiz to its next level of growth by turning
                it into a company that is shaped entirely by the market it
                serves.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
