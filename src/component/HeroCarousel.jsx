import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import img1 from "../assets/images/homepage/Carousel/Drivers License.jpg";
import img2 from "../assets/images/homepage/Carousel/Pick - Laptop.jpg";
import img3 from "../assets/images/homepage/Carousel/Secure Center.jpg";
import img4 from "../assets/images/homepage/Carousel/Skill Library.jpg";

const SLIDES = [
  { id: 1, image: img1, alt: "Drivers License Verification" },
  { id: 2, image: img2, alt: "Pick Laptop Assessment" },
  { id: 3, image: img3, alt: "Secure Testing Center" },
  { id: 4, image: img4, alt: "Skill Library" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Automatic slide every 2 seconds (matching your autoplaySpeed={2000})
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % SLIDES.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrent((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const nextSlide = () => {
    setCurrent((prev) => (prev + 1) % SLIDES.length);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-white pb-15"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Carousel Track Wrapper */}
      <div className="relative h-screen w-full overflow-hidden bg-[#364d79]">
        <div
          className="flex h-full w-full transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {SLIDES.map((slide) => (
            <div key={slide.id} className="h-full w-full shrink-0">
              <img
                src={slide.image}
                alt={slide.alt}
                className="block h-screen w-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-xs transition hover:bg-black/60 cursor-pointer"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-4 top-1/2 z-20 -translate-y-1/2 rounded-full bg-black/35 p-2.5 text-white backdrop-blur-xs transition hover:bg-black/60 cursor-pointer"
        >
          <ChevronRight className="h-6 w-6" />
        </button>

        {/* Bottom Indicator Dots */}
        <div className="absolute bottom-6 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                current === idx
                  ? "w-7 bg-white"
                  : "w-2.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Bottom Divider Line (from your original layout) */}
      <div className="mx-10 border-b-2 border-gray-200 pb-4" />
    </section>
  );
}
