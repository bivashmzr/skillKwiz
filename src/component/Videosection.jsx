import { useRef, useState } from "react";
import { Play } from "lucide-react";
import aboutVideo from "../assets/images/aboutpage/about_video.mp4"; // <-- Update path to your video file
import videoPoster from "../assets/images/aboutpage/about_video1.png"; // <-- Optional thumbnail image

export default function VideoSection() {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlayClick = () => {
    if (!videoRef.current) return;
    videoRef.current.play();
    setIsPlaying(true);
  };

  return (
    <section className="w-full bg-white py-10 font-sans">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <div className="relative w-full overflow-hidden rounded-lg bg-slate-200 shadow-md">
          {/* Full-Width Video Element */}
          <video
            ref={videoRef}
            poster={videoPoster}
            controls={isPlaying}
            playsInline
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="block max-h-[540px] w-full object-cover"
          >
            <source src={aboutVideo} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Soft Overlay + Centered Royal Blue Play Button (shown when paused) */}
          {!isPlaying && (
            <div
              onClick={handlePlayClick}
              className="group absolute inset-0 flex cursor-pointer items-center justify-center bg-white/35 transition-colors duration-300 hover:bg-white/20"
            >
              <button
                type="button"
                aria-label="Play video"
                className="flex h-20 w-20 items-center justify-center rounded-full bg-[#003B8E] text-white shadow-xl transition-transform duration-300 group-hover:scale-110 sm:h-24 sm:w-24 cursor-pointer"
              >
                <Play className="ml-1.5 h-9 w-9 fill-slate-200 text-slate-200 sm:h-11 sm:w-11" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
