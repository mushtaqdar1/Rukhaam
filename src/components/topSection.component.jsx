import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";

const PlayIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M8 5v14l11-7z" />
  </svg>
);
const BookOpenIcon = ({ size = 28 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
  </svg>
);
const CityIcon = ({ size = 28 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M6 21V7M10 21V7M14 21V7M18 21V7M12 21V3"></path>
  </svg>
);
const UserGraduateIcon = ({ size = 28 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
    <path d="M6 12v5c0 1.7.7 3.2 2 4.2.8.6 2.2.8 3 .3l-3-3"></path>
    <path d="M18 12v5c0 1.7-.7 3.2-2 4.2-.8.6-2.2.8-3 .3l3-3"></path>
  </svg>
);
const ClipboardListIcon = ({ size = 28 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
    <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
    <path d="M12 11h4M12 16h4M8 11h.01M8 16h.01"></path>
  </svg>
);
const DownloadIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

const FeatureCard = ({ icon, title, children }) => {
  return (
    <div className="bg-card p-6 rounded-xl shadow-md flex flex-col card-hover">
      <div className="text-primary  mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-foreground/80 text-sm">{children}</p>
    </div>
  );
};

export const IvyLeagueSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const youtubeVideoId = "w2WpiU4YYtY";
  const thumbnailUrl = `https://i.ytimg.com/vi/${youtubeVideoId}/hqdefault.jpg`;

  return (
    <div className="font-sans ">
      {/* Top Hero Section */}
      <div className="bg-background pt-24 pb-32">
        <div className="container mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Text Content */}
            <div className="text-center lg:text-left min-h-[300px] md:min-h-0">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                Kashmir's <span className="text-primary">Own College</span>
                <br />
                <Typewriter
                  words={[
                    "for Computer Science Engineering",
                    "for Artificial Intelligence",
                    "for Civil Engineering",
                    "for Future Innovators",
                  ]}
                  loop={1}
                  cursor
                  cursorStyle="|"
                  typeSpeed={60}
                  deleteSpeed={40}
                  delaySpeed={1500}
                />
              </h1>
              <p className="mt-4">
                Industry-Integrated Undergraduate Programme Built by Leaders
                from Microsoft, Google, Meta, Adobe, and Amazon.
              </p>
              <div className="flex items-center justify-center lg:justify-start space-x-3 mt-6">
                <span>Microsoft</span>
                <span>Google</span>
                <span>Amazon</span>
                <span className="font-bold">Meta</span>
                <span>Adobe</span>
              </div>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button className="cosmic-button w-full sm:w-auto">
                  <a href="/#register">Apply Now</a>
                </button>
                <button className="border border-border text-foreground/80 font-bold py-2 px-8 rounded-full w-full sm:w-auto flex items-center justify-center gap-2 transition-colors hover:bg-primary/10 hover:text-primary">
                  <DownloadIcon /> Download Brochure
                </button>
              </div>
              <p className="mt-2 text-xs text-gray-500">
                *150 students admitted so far on the basis of merit.
              </p>
            </div>

            {/* Right Column: Video Player */}
            <div className="flex justify-center">
              <div className="w-full max-w-lg aspect-video rounded-xl shadow-2xl overflow-hidden bg-card flex items-center justify-center">
                {isPlaying ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0&modestbranding=1`}
                    title="KCET Promotional Video"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                ) : (
                  <div
                    className="relative w-full h-full cursor-pointer group flex items-center justify-center"
                    onClick={() => setIsPlaying(true)}
                  >
                    <img
                      src={thumbnailUrl}
                      alt="Video Thumbnail"
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-90 transition-opacity"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors"></div>
                    <div className="absolute bg-card/50 backdrop-blur-sm p-4 rounded-full">
                      <PlayIcon className="w-16 h-16 text-white/90 group-hover:text-primary transition-colors" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section with Feature Cards */}
      <div className="bg-background transition-colors duration-300 py-24">
        <div className="container mx-auto px-6 lg:px-8 -mt-36">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 ">
            <FeatureCard icon={<BookOpenIcon />} title="CS & AI & Much more">
              4 Years Full Time Under Graduate Program
            </FeatureCard>
            <FeatureCard icon={<CityIcon />} title="Kashmir">
              Fully <span className="font-semibold">residential</span>
            </FeatureCard>
            <FeatureCard icon={<UserGraduateIcon />} title="Eligibility">
              For current class 12 students &{" "}
              <span className="font-semibold">Pass out with Mathematics</span>
            </FeatureCard>
            <FeatureCard icon={<ClipboardListIcon />} title="Limited Seats">
              In 2025 only the top <span className="font-semibold">3.7%</span>{" "}
              talented students were shortlisted
            </FeatureCard>
          </div>
        </div>
      </div>
    </div>
  );
};
