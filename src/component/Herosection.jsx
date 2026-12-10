import { useState, useEffect } from "react";
import { BookOpen, ShieldCheck, RefreshCw } from "lucide-react";
import "../style/style.css"; // Make sure this points to your CSS file
import skills1 from "../assets/images/homepage/image1.png";
import skills2 from "../assets/images/homepage/image2.png";
import skills3 from "../assets/images/homepage/image3.png";
import skills4 from "../assets/images/homepage/image4.png";
import bgImage from "../assets/images/homepage/why_choose_banner_2.png";

const LEFT_IMAGES = [
  {
    src: skills1,
    alt: "Software engineer working on code",
  },
  {
    src: skills2,
    alt: "Data analyst reviewing metrics",
  },
];

const RIGHT_IMAGES = [
  {
    src: skills3,
    alt: "Professional taking an online assessment",
  },
  {
    src: skills4,
    alt: "Engineer working at workstation",
  },
];

const CardDeck = ({ images, side }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Subtle auto-rotation every 4.5 seconds unless hovered
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <div
      className={`sk-deck sk-deck-${side}`}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={handleNext}
      title="Click to switch image"
    >
      {images.map((img, idx) => {
        // Position relative to active card: 0 = front, 1 = middle, 2 = back
        const position = (idx - activeIndex + images.length) % images.length;
        return (
          <div key={idx} className={`sk-card sk-pos-${position} `}>
            <img src={img.src} alt={img.alt} loading="lazy" />
          </div>
        );
      })}
    </div>
  );
};
const FEATURES = [
  {
    id: "skill-library",
    title: "Skill Library",
    text: "Access our extensive library of skill assessments covering technical, professional, and soft skills for comprehensive candidate evaluation.",
    icon: BookOpen,
    position: "left",
  },
  {
    id: "secure-testing",
    title: "Secure Testing",
    text: "Our testing is done in secure content-aware environments. Candidates are authenticated through multiple identification layers including biometric verification such as facial recognition, security numbers, which are then periodically validated throughout the test.",
    icon: ShieldCheck,
    position: "center",
  },
  {
    id: "flexible-pricing",
    title: "Flexible Pricing",
    text: "Our pricing model is designed to scale with your needs. Pay only for what you use with our credit-based system. Larger organizations can benefit from our Enterprise plan with unlimited testing and custom features.",
    icon: RefreshCw,
    position: "right",
  },
];

const Herosection = ({ onGetStarted }) => {
  const [activeId, setActiveId] = useState("secure-testing");

  return (
    <>
      <section className="sk-hero-section w-full bg-white py-25 lg:py-28 ">
        <div className="sk-hero-container mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-6 lg:flex-row lg:gap-16">
          {/* Larger Left Stacked Card Deck */}
          <div className="shrink-0 scale-105 sm:scale-110 lg:scale-125">
            <CardDeck images={LEFT_IMAGES} side="left" size="lg" />
          </div>

          {/* Larger Center Heading & Paragraph */}
          <div className="sk-hero-content max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#003B82] sm:text-4xl lg:text-5xl">
              Authenticate Skills, Simplify Hiring
            </h2>
            <p className="mt-6 text-base leading-relaxed text-[#4A4A4A] sm:text-lg lg:text-xl">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Larger Right Stacked Card Deck */}
          <div className="shrink-0 scale-105 sm:scale-110 lg:scale-125">
            <CardDeck images={RIGHT_IMAGES} side="right" size="lg" />
          </div>
        </div>
      </section>
      <section className="relative w-full pt-20 overflow-hidden bg-white font-sans">
        {/* =========================================================
          CONTAINER 1: Top Dark Blue Header Container
         ========================================================= */}
        <div className="relative h-[340px] w-full bg-[#061844]">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: `url(${bgImage})` }}
          />

          <div className="relative z-10 mx-auto max-w-4xl px-4 pt-14 text-center sm:px-6">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Why Choose Skill<span className="text-rose-500">Kwiz</span> ?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/85 sm:text-base">
              Discover our unique value propositions designed to enhance your
              recruitment strategy.
              <br className="hidden sm:inline" /> Experience the difference
              SkillKwiz can make in your organization.
            </p>
          </div>
        </div>

        {/* =========================================================
          WHITE SPACE GAP BETWEEN BOTH CONTAINERS
         ========================================================= */}
        <div className="h-44 w-full bg-white" />

        {/* =========================================================
          CONTAINER 2: Bottom Dark Blue Container + CTA Section
         ========================================================= */}
        <div className="relative min-h-[430px] w-full bg-[#061844] pt-48 pb-16">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: `url(${bgImage})` }}
          />

          {/* Join the Talent Revolution Content */}
          <div className="relative z-10 mx-auto max-w-3xl px-4 text-center sm:px-6">
            <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Join the Talent Revolution
            </h3>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-blue-100/90 sm:text-base">
              Take the first step towards transforming your hiring process. Make
              selections in line with our tried and tested platform.
            </p>

            <div className="mt-7">
              <button
                type="button"
                onClick={onGetStarted}
                className="rounded-md bg-[#FACC15] px-8 py-3 text-sm font-semibold text-slate-900 shadow-md transition-all duration-200 hover:bg-yellow-300 hover:shadow-lg active:scale-95 cursor-pointer"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>

        {/* =========================================================
          3 FANNED CARDS OVERLAY (Bridging Top, White Gap & Bottom)
         ========================================================= */}
        <div className="relative z-20 mx-auto -mt-[690px] mb-[320px] flex max-w-5xl flex-col items-center justify-center gap-6 px-4 md:flex-row md:gap-0">
          {FEATURES.map((card) => {
            const IconComponent = card.icon;
            const isCenter = card.position === "center";
            const isLeft = card.position === "left";
            const isRight = card.position === "right";
            const isHoveredOrActive = activeId === card.id;

            let positionClasses = "";
            if (isCenter) {
              positionClasses = "z-20 md:scale-105 shadow-2xl";
            } else if (isLeft) {
              positionClasses =
                "z-10 md:-mr-10 md:-rotate-12 md:translate-y-4 hover:z-30 hover:rotate-0 hover:-translate-y-2 hover:scale-105 shadow-xl";
            } else if (isRight) {
              positionClasses =
                "z-10 md:-ml-10 md:rotate-12 md:translate-y-4 hover:z-30 hover:rotate-0 hover:-translate-y-2 hover:scale-105 shadow-xl";
            }

            return (
              <div
                key={card.id}
                onMouseEnter={() => setActiveId(card.id)}
                onMouseLeave={() => setActiveId("secure-testing")}
                onClick={() => setActiveId(card.id)}
                className={`w-full max-w-[300px] cursor-pointer rounded-2xl border border-slate-100 bg-white px-7 py-9 text-center transition-all duration-300 ease-out ${positionClasses} ${
                  isHoveredOrActive && !isCenter
                    ? "ring-2 ring-blue-500/20"
                    : ""
                }`}
              >
                {/* Light Blue Circular Icon Badge */}
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-[#0A3D7A]">
                  <IconComponent className="h-8 w-8 stroke-[2]" />
                </div>

                {/* Card Title */}
                <h3 className="mb-3.5 text-xl font-bold text-[#0A3D7A]">
                  {card.title}
                </h3>

                {/* Card Description */}
                <p className="text-[13.5px] leading-relaxed text-slate-600">
                  {card.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Herosection;
