import { useState, useEffect } from "react";
import Footer from "../component/Footer";
import Navbar from "../component/Navbar";

// 3 Slides for the top 3-card carousel (1st bar = Slide 1, 2nd bar = Slide 2, 3rd bar = Slide 3)
const CAROUSEL_SLIDES = [
  [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80",
      title: "The Importance of Upskilling in Today's Job Market",
      subtitle: "Why Upskilling Matters in 2025",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80",
      title: "How Gamified Learning Enhances Skill Retention",
      subtitle: "The Psychology Behind Gamification",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      title: "Soft Skills vs. Hard Skills: What Matters More?",
      subtitle: "The Difference Between Soft and Hard Skills",
    },
  ],
  [
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      title: "Building High-Performing Teams Through Continuous Learning",
      subtitle: "Team Growth Strategies in 2025",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      title: "Data-Driven Skill Assessments for Modern Recruiters",
      subtitle: "Hiring with Confidence & Precision",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80",
      title: "Closing the Technical Skill Gap in Enterprise Teams",
      subtitle: "Future-Proofing Your Workforce",
    },
  ],
  [
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=800&q=80",
      title: "The Rise of AI-Powered Skill Evaluation Platforms",
      subtitle: "Next-Gen Talent Intelligence",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80",
      title: "Microlearning Habits That Drive Long-Term Mastery",
      subtitle: "Small Steps to Big Career Wins",
    },
    {
      id: 9,
      image:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=800&q=80",
      title: "Preparing Candidates for Real-World Technical Challenges",
      subtitle: "Practical Assessments Over Resumes",
    },
  ],
];

// Middle 2-Column Wide Feature Cards
const FEATURED_ARTICLES = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
    title: "Top 10 Tech Skills That Can Land You a High-Paying Job",
    subtitle: "Why Tech Skills Are Essential in 2025",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    title: "How to Stay Motivated While Learning New Skills",
    subtitle: "Why Motivation Is Key to Skill Development",
  },
];

// Bottom "Mastering Knowledge & Growth" 6-Item Grid
const KNOWLEDGE_LIST = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=300&q=80",
    tag: "Trends to Watch in 2025",
    title: "The Future of Online Learning",
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=300&q=80",
    tag: "Trends to Watch in 2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1535223289827-42f1e9919769?auto=format&fit=crop&w=300&q=80",
    tag: "Trends to Watch in 2025",
    title: "How Gamification Enhances Learning & Engagement",
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=300&q=80",
    tag: "Trends to Watch in 2025",
    title: "5 Essential Skills to Boost Your Career in 2025",
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=300&q=80",
    tag: "Trends to Watch in 2025",
    title: "The Power of Microlearning",
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=300&q=80",
    tag: "Trends to Watch in 2025",
    title: "Revolutionizing the Way We Learn",
  },
];

export default function BlogPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic slide transition every 4 seconds (pauses when hovering cards or bars)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % CAROUSEL_SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <>
      <Navbar />
      <div className="min-h-screen lg:pt-20 md:pt-20 sm:pt-20 w-full bg-white font-sans text-[#272727]">
        {/* =========================================================
1. SUBTITLE + TOP SLIDER BARS + 3-CARD CAROUSEL
         ========================================================= */}
        <section
          className="mx-auto max-w-7xl px-6 pt-8 pb-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Intro Tagline */}
          <p className="text-center text-sm text-[#272727] sm:text-[15px]">
            In a world of constant change, continuous learning is the key to
            success...
          </p>

          {/* Top Horizontal Slider Bars (Hover or Click any bar to switch slides smoothly) */}
          <div className="mt-6 mb-7 flex items-center justify-center gap-3">
            {CAROUSEL_SLIDES.map((_, idx) => {
              const isActive = activeSlide === idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onMouseEnter={() => setActiveSlide(idx)}
                  onClick={() => setActiveSlide(idx)}
                  aria-label={`Show slide ${idx + 1}`}
                  className="group py-2 cursor-pointer focus:outline-none"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive
                        ? "w-32 bg-[#003B82]"
                        : "w-16 bg-blue-200 group-hover:bg-blue-400"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Sliding Track of 3-Card Groups (No onMouseEnter slide-shift on cards = Zero Flicker) */}
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${activeSlide * 100}%)` }}
            >
              {CAROUSEL_SLIDES.map((slideGroup, groupIdx) => (
                <div
                  key={groupIdx}
                  className="grid w-full shrink-0 grid-cols-1 gap-7 md:grid-cols-3"
                >
                  {slideGroup.map((card) => (
                    <article
                      key={card.id}
                      className="group cursor-pointer rounded-lg transition-transform duration-300 hover:-translate-y-1"
                    >
                      <div className="overflow-hidden rounded-sm bg-slate-100">
                        <img
                          src={card.image}
                          alt={card.title}
                          loading="lazy"
                          className="h-[320px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      </div>

                      <h3 className="mt-4 text-base font-bold leading-snug text-[#272727] transition-colors duration-300 group-hover:text-[#003B82] sm:text-[17px]">
                        {card.title}
                      </h3>

                      <p className="mt-1.5 text-xs font-medium text-[#1E56A0] sm:text-[13px]">
                        {card.subtitle}
                      </p>
                    </article>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
2. MIDDLE 2-COLUMN WIDE FEATURED ARTICLES
         ========================================================= */}
        <section className="mx-auto max-w-7xl px-6 py-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {FEATURED_ARTICLES.map((article) => (
              <article key={article.id} className="group cursor-pointer">
                <div className="overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="h-[260px] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 sm:h-[300px]"
                  />
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#272727] transition-colors duration-300 group-hover:text-[#003B82] sm:text-xl">
                  {article.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-slate-500 sm:text-sm">
                  {article.subtitle}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* =========================================================
3. BOTTOM SECTION: MASTERING KNOWLEDGE & GROWTH
         ========================================================= */}
        <section className="mx-auto max-w-7xl px-6 pt-10 pb-20">
          {/* Heading & Intro Paragraph */}
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold tracking-tight text-[#1E1E1E] sm:text-3xl">
              Mastering Knowledge &amp; Growth
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#3B3B3B] sm:text-[15px]">
              Knowledge is the foundation of growth. Embrace new ideas, sharpen
              your skills, and stay inspired with insights that empower you to
              achieve more in both your personal and professional journey.
            </p>
          </div>

          {/* 2-Column x 3-Row Thumbnail Article List */}
          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
            {KNOWLEDGE_LIST.map((item) => (
              <article
                key={item.id}
                className="group flex cursor-pointer items-center gap-5"
              >
                <div className="h-24 w-24 shrink-0 overflow-hidden bg-slate-100">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-500 sm:text-[13px]">
                    {item.tag}
                  </p>
                  <h3 className="mt-1 text-base font-bold leading-snug text-[#1E1E1E] transition-colors duration-300 group-hover:text-[#003B82] sm:text-[17px]">
                    {item.title}
                  </h3>
                </div>
              </article>
            ))}
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
