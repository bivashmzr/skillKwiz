import { useState, useEffect } from "react";
import { BookOpen, ShieldCheck, RefreshCw } from "lucide-react";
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

  const isLeft = side === "left";

  return (
    <div
      className="group relative mx-auto h-[300px] w-[270px] shrink-0 cursor-pointer select-none sm:h-[360px] sm:w-[320px] xl:h-[390px] xl:w-[350px]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onClick={handleNext}
      title="Click to switch image"
    >
      {images.map((img, idx) => {
        const position = (idx - activeIndex + images.length) % images.length;
        const isFront = position === 0;

        // Keep layout footprint explicit instead of using outer transform: scale()
        const positionClasses = isFront
          ? isLeft
            ? "z-20 translate-x-0 translate-y-0 -rotate-6 scale-100 opacity-100"
            : "z-20 translate-x-0 translate-y-0 rotate-6 scale-100 opacity-100"
          : isLeft
          ? "z-10 translate-x-10 translate-y-5 rotate-6 scale-95 opacity-95 sm:translate-x-14 sm:translate-y-7 group-hover:translate-x-16 sm:group-hover:translate-x-20 group-hover:rotate-12"
          : "z-10 -translate-x-10 translate-y-5 -rotate-6 scale-95 opacity-95 sm:-translate-x-14 sm:translate-y-7 group-hover:-translate-x-16 sm:group-hover:-translate-x-20 group-hover:-rotate-12";

        return (
          <div
            key={idx}
            className={`absolute top-2 ${
              isLeft ? "left-3 sm:left-4" : "right-3 sm:right-4"
            } h-[260px] w-[190px] overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-500 ease-out sm:h-[310px] sm:w-[230px] xl:h-[340px] xl:w-[250px] ${positionClasses}`}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="block h-full w-full object-cover"
            />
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
      {/* =========================================================
          HERO SECTION
         ========================================================= */}
      <section className="w-full overflow-x-clip bg-white py-14 sm:py-20 lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-12 px-4 sm:px-6 lg:flex-row lg:gap-8">
          {/* Left Stacked Card Deck */}
          <CardDeck images={LEFT_IMAGES} side="left" />

          {/* Center Heading & Paragraph */}
          <div className="z-30 max-w-xl px-2 text-center">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[#003B82] sm:text-4xl lg:text-5xl">
              Authenticate Skills, Simplify Hiring
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#4A4A4A] sm:mt-6 sm:text-lg lg:text-xl">
              SkillKwiz ensures professionals are evaluated accurately in their
              chosen fields. Our secure testing centers provide authenticated
              skill assessments, giving you instant access to verified
              reports—eliminating the need for lengthy technical interviews.
            </p>
          </div>

          {/* Right Stacked Card Deck */}
          <CardDeck images={RIGHT_IMAGES} side="right" />
        </div>
      </section>

      {/* =========================================================
          WHY CHOOSE SKILLKWIZ + FANNED CARDS SECTION
         ========================================================= */}
      <section className="relative w-full overflow-x-clip bg-white pt-10 font-sans">
        {/* Top Dark Blue Banner */}
        <div className="relative bg-[#061844] pt-14 pb-44 sm:pt-16 sm:pb-52">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: `url(${bgImage})` }}
          />
          <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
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

        {/* 3 Fanned Cards (Naturally pulled up into the banner without giant negative margins) */}
        <div className="relative z-20 mx-auto -mt-32 flex max-w-5xl flex-col items-center justify-center gap-6 px-4 sm:-mt-36 md:flex-row md:items-stretch md:gap-0">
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
                "z-10 md:-mr-6 lg:-mr-10 md:-rotate-6 lg:-rotate-12 md:translate-y-4 hover:z-30 hover:rotate-0 hover:-translate-y-2 hover:scale-105 shadow-xl";
            } else if (isRight) {
              positionClasses =
                "z-10 md:-ml-6 lg:-ml-10 md:rotate-6 lg:rotate-12 md:translate-y-4 hover:z-30 hover:rotate-0 hover:-translate-y-2 hover:scale-105 shadow-xl";
            }

            return (
              <div
                key={card.id}
                onMouseEnter={() => setActiveId(card.id)}
                onMouseLeave={() => setActiveId("secure-testing")}
                onClick={() => setActiveId(card.id)}
                className={`w-full max-w-[340px] cursor-pointer rounded-2xl border border-slate-100 bg-white px-6 py-8 text-center transition-all duration-300 ease-out md:max-w-[300px] md:px-7 md:py-9 ${positionClasses} ${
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

        {/* Bottom Dark Blue Banner + CTA Section */}
        <div className="relative -mt-32 bg-[#061844] pt-44 pb-16 sm:-mt-36 sm:pt-48">
          <div
            className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-60"
            style={{ backgroundImage: `url(${bgImage})` }}
          />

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
                className="cursor-pointer rounded-md bg-[#FACC15] px-8 py-3 text-sm font-semibold text-slate-900 shadow-md transition-all duration-200 hover:bg-yellow-300 hover:shadow-lg active:scale-95"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Herosection;