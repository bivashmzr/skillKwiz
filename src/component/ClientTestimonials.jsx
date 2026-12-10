import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    name: "Jennifer Cooper",
    role: "Startup Founder, TechFlow",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    quote:
      "SkillKwiz has transformed our hiring process. We've reduced our time-to-hire by 40% and improved candidate quality significantly. The detailed skill reports give us confidence in every hire.",
  },
  {
    id: 2,
    name: "Michael Donovan",
    role: "HR Director, Global Systems",
    avatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
    quote:
      "As an enterprise with hundreds of technical hires annually, SkillKwiz has been invaluable. Their comprehensive skill assessments and secure testing environment ensure we get accurate insights into candidate capabilities.",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Talent Acquisition, InnovateTech",
    avatar:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
    quote:
      "The flexibility of SkillKwiz's platform is what sets it apart. We can customize assessments to our specific needs, and the detailed reports help us make data-driven hiring decisions every single time.",
  },
  {
    id: 4,
    name: "David Patel",
    role: "VP of Engineering, CloudScale",
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
    quote:
      "Our senior engineers used to spend hours screening candidates. With SkillKwiz's verified assessments, we only interview candidates who already proved their hands-on coding and problem-solving skills.",
  },
  {
    id: 5,
    name: "Emily Carter",
    role: "Head of People, NexGen Labs",
    avatar:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
    quote:
      "Seamless onboarding, reliable proctoring, and crystal-clear candidate scorecards. SkillKwiz gave our recruitment team the speed and accuracy we needed to scale globally.",
  },
];

export default function ClientTestimonials() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const total = TESTIMONIALS.length;

  // Automatic horizontal slide every 4 seconds (pauses on hover)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused, total]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Calculate circular offset (-2, -1, 0, +1, +2) so all 5 cards slide smoothly
  const getOffset = (index) => {
    let diff = index - activeIndex;
    if (diff > Math.floor(total / 2)) diff -= total;
    if (diff < -Math.floor(total / 2)) diff += total;
    return diff;
  };

  return (
    <section
      className="w-full overflow-hidden bg-white py-16 px-4 font-sans select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Section Heading */}
      <h2 className="mb-12 text-center text-3xl font-bold text-slate-900 sm:text-4xl">
        What Our Clients Say
      </h2>

      {/* Slider Track Container */}
      <div className="relative mx-auto flex h-[390px] max-w-6xl items-center justify-center sm:h-[410px]">
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous testimonial"
          className="absolute left-0 sm:left-2 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-md transition hover:scale-105 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        {/* All 5 Cards Mounted for Smooth Sliding Motion */}
        {TESTIMONIALS.map((item, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const isLeft = offset === -1;
          const isRight = offset === 1;
          const isVisible = isCenter || isLeft || isRight;

          // Position & scale styles for smooth horizontal glide
          let slideStyle;
          if (isCenter) {
            slideStyle =
              "z-30 translate-x-0 scale-100 opacity-100 bg-[#003B82] shadow-2xl";
          } else if (isLeft) {
            slideStyle =
              "z-20 -translate-x-[108%] scale-[0.76] opacity-90 bg-[#4A76A8] shadow-md hidden md:block hover:opacity-100";
          } else if (isRight) {
            slideStyle =
              "z-20 translate-x-[108%] scale-[0.76] opacity-90 bg-[#4A76A8] shadow-md hidden md:block hover:opacity-100";
          } else if (offset < -1) {
            slideStyle =
              "z-10 -translate-x-[190%] scale-[0.6] opacity-0 pointer-events-none bg-[#4A76A8]";
          } else {
            slideStyle =
              "z-10 translate-x-[190%] scale-[0.6] opacity-0 pointer-events-none bg-[#4A76A8]";
          }

          return (
            <div
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              style={{
                transition:
                  "transform 650ms cubic-bezier(0.22, 1, 0.36, 1), opacity 500ms ease, background-color 500ms ease",
              }}
              className={`absolute w-[90%] max-w-[490px] cursor-pointer rounded-lg px-7 py-10 text-center text-white sm:px-10 sm:py-12 ${slideStyle}`}
            >
              {/* Circular Avatar */}
              <img
                src={item.avatar}
                alt={item.name}
                className="mx-auto mb-5 h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm"
              />

              {/* Client Name */}
              <h3 className="text-xl font-bold tracking-tight">{item.name}</h3>

              {/* Role & Company */}
              <p className="mt-0.5 text-sm text-blue-100/90">{item.role}</p>

              {/* 5 Yellow Stars */}
              <div className="my-3.5 flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>

              {/* Quote Text */}
              <p
                className={`mt-4 text-sm leading-relaxed text-white/95 sm:text-[15px] ${
                  isVisible && !isCenter ? "line-clamp-4" : ""
                }`}
              >
                "{item.quote}"
              </p>
            </div>
          );
        })}

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next testimonial"
          className="absolute right-0 sm:right-2 z-40 flex h-10 w-10 items-center justify-center rounded-full border border-slate-100 bg-white text-slate-600 shadow-md transition hover:scale-105 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* 5 Bottom Pagination Dots (Active dot expands into a pill) */}
      <div className="mt-6 flex items-center justify-center gap-2.5">
        {TESTIMONIALS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              activeIndex === idx
                ? "w-6 bg-[#003B82]"
                : "w-2.5 bg-slate-300 hover:bg-slate-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
