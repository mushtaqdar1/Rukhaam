import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
// Inline SVG for Play Icon
const PlayIcon = ({ className = "w-10 h-10" }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);

// Inline SVGs for Navigation Arrows
const ArrowLeftIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15.75 19.5L8.25 12l7.5-7.5"
    />
  </svg>
);
const ArrowRightIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8.25 4.5l7.5 7.5-7.5 7.5"
    />
  </svg>
);

// Sample video data
const videos = [
  {
    id: 1,
    youtubeId: "cKxRvEZ3dWA",
    tag: "Built",
    highlight: "ROBODOG",
    suffix: "with ML",
    thumbnail: "https://kcet.edu.in/wp-content/uploads/2025/05/DSC09113-scaled.jpg",
  },
  {
    id: 2,
    youtubeId: "NswbH8wNfys",
    tag: "Built",
    highlight: "GLASSES",
    suffix: "for the blind using AR/VR",
    thumbnail: "https://kcet.edu.in/wp-content/uploads/2025/05/DSC09113-scaled.jpg",
  },
  {
    id: 3,
    youtubeId: "0bTjT_z-zF4",
    tag: "Built",
    highlight: "PERSONAL THERAPIST",
    suffix: "with LLM",
    thumbnail: "https://kcet.edu.in/wp-content/uploads/2025/05/DSC09113-scaled.jpg",
  },
  {
    id: 4,
    youtubeId: "UoXG-92R620",
    tag: "ANALYSED",
    highlight: "Blood Report",
    suffix: "with AI",
    thumbnail: "https://kcet.edu.in/wp-content/uploads/2025/05/DSC09113-scaled.jpg",
  },
  {
    id: 5,
    youtubeId: "l8Yj5D8mG3Y",
    tag: "Cracked",
    highlight: "INTERNS",
    suffix: "with amazing DSA skills",
    thumbnail: "https://kcet.edu.in/wp-content/uploads/2025/05/DSC09113-scaled.jpg",
  },
];

export const ProjectVideoSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [playingVideoId, setPlayingVideoId] = useState(null);

  const handleThumbnailClick = (video) => {
    setPlayingVideoId(video.id);
  };

  const goToSlide = (index) => {
    setPlayingVideoId(null); // Stop video when navigating
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setPlayingVideoId(null);
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? videos.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    setPlayingVideoId(null);
    const isLastSlide = currentIndex === videos.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const progressPercentage = ((currentIndex + 1) / videos.length) * 100;

  return (
    <section
      className="bg-background py-24 pt-16 pb-24 transition-colors duration-300 overflow-hidden"
      id="projectsBystudents"
    >
      <div className="container text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 opacity-0 animate-fade-in-delay-1">
          <Typewriter
            words={["Start Building From Day 1"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </h1>
        <p className="mt-2 text-foreground/60 text-sm md:text-base max-w-3xl mx-auto opacity-0 animate-fade-in-delay-1">
          Build 50+ real-world projects of your interest under the mentorship of
          ex-Google, Amazon, Meta Engineers, and Harvard Alumni.
        </p>
      </div>

      <div className="container max-w-7xl mx-auto relative px-10">
        {/* Previous Button */}
        <button
          onClick={goToPrevious}
          className="absolute top-1/2 left-0 -translate-y-1/2 z-20 bg-card/70 backdrop-blur-sm border border-border p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
          aria-label="Previous slide"
        >
          <ArrowLeftIcon className="w-6 h-6 text-foreground" />
        </button>

        {/* Slider Container */}
        <div className="relative w-full h-[50vw] max-h-[500px] min-h-[300px]">
          {videos.map((video, index) => {
            const isCurrent = index === currentIndex;

            return (
              <div
                key={video.id}
                className="absolute top-0 left-0 w-full h-full transition-opacity duration-500"
                style={{
                  opacity: isCurrent ? 1 : 0,
                  zIndex: isCurrent ? 10 : 1,
                  pointerEvents: isCurrent ? "auto" : "none",
                }}
              >
                {playingVideoId === video.id ? (
                  // Video Player
                  <iframe
                    className="w-full h-full rounded-2xl"
                    src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1`}
                    title={video.highlight}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  // Thumbnail View
                  <div
                    className="relative w-full h-full cursor-pointer group rounded-2xl overflow-hidden bg-slate-800 flex items-center justify-center"
                    onClick={() => handleThumbnailClick(video)}
                  >
                    <img
                      src={video.thumbnail}
                      alt={video.highlight}
                      className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>

                    {/* Play Icon */}
                    <div className="absolute bg-black/20 backdrop-blur-sm p-3 rounded-full group-hover:scale-110 transition-transform">
                      <PlayIcon className="w-12 h-12 text-white/80" />
                    </div>

                    {/* Text Content */}
                    <div className="relative z-10 p-8 self-end w-full text-white text-left">
                      <p className="text-sm text-gray-300 leading-tight mb-1">
                        {video.tag}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-bold leading-tight text-primary">
                        {video.highlight}
                      </h3>
                      <p className="text-base text-gray-200 leading-tight">
                        {video.suffix}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Next Button */}
        <button
          onClick={goToNext}
          className="absolute top-1/2 right-0 -translate-y-1/2 z-20 bg-card/70 backdrop-blur-sm border border-border p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
          aria-label="Next slide"
        >
          <ArrowRightIcon className="w-6 h-6 text-foreground" />
        </button>

        {/* Navigation Controls */}
        <div className="mt-8">
          {/* Progress Bar */}
          <div className="relative w-full h-1 bg-border/20 rounded-full mb-4">
            <div
              className="absolute top-0 left-0 h-1 bg-border rounded-full transition-all duration-300"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-3">
            {videos.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors ${
                  currentIndex === index
                    ? "bg-primary"
                    : "bg-border hover:bg-border/70"
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
