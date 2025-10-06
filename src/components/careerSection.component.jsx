import React, { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
const InfoCard = ({ className, children }) => (
  <div
    className={`rounded-2xl p-6 flex flex-col justify-center text-left shadow-lg opacity-0 ${className}`}
  >
    {children}
  </div>
);

const WavePattern = () => (
  <svg
    className="absolute bottom-0 right-0 h-full w-1/2 md:w-1/3 text-border/10"
    preserveAspectRatio="none"
    viewBox="0 0 100 100"
    fill="currentColor"
  >
    <path d="M0,100 C20,80 40,110 60,80 S80,50 100,60 L100,100 Z"></path>
  </svg>
);

export const StellarCareerSection = () => {
  const [playVideo, setPlayVideo] = useState(false);
  const youtubeVideoId = "668nUCeBHyY"; // Placeholder Video ID

  return (
    <section className="bg-background  transition-colors py-24 duration-300">
      <div className="container text-center">
        {/* Section Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-foreground opacity-0 animate-fade-in">
          <Typewriter
            words={["Stellar Career Prospects"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </h2>
        <p className="mt-2 text-foreground/60 text-base opacity-0 animate-fade-in-delay-1">
          Launch Your Career with Proven Success
        </p>

        {/* Main Grid Layout */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {/* Card 1: 2 Lakh / Month */}
          <InfoCard className="bg-primary text-primary-foreground animate-fade-in-delay-1 md:col-span-1 lg:row-span-1">
            <h3 className="text-4xl font-bold">2 Lakh / Month</h3>
            <p className="mt-1">Highest 2nd-year internship stipend</p>
          </InfoCard>

          {/* Card 2: YouTube Video */}
          <div className="relative aspect-video rounded-2xl overflow-hidden shadow-lg animate-fade-in-delay-2 md:col-span-2 lg:col-span-2 lg:row-span-2">
            {playVideo ? (
              <iframe
                className="w-full h-full"
                src={`https://www.youtube.com/embed/${youtubeVideoId}?autoplay=1&rel=0&modestbranding=1`}
                title="Stellar Career Prospects Video"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div
                className="w-full h-full cursor-pointer group bg-slate-800 flex items-center justify-center"
                onClick={() => setPlayVideo(true)}
              >
                <img
                  src={`https://i.ytimg.com/vi/${youtubeVideoId}/hqdefault.jpg`}
                  alt="Video Thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity"
                />
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="relative z-10 bg-black/30 backdrop-blur-sm p-3 rounded-full group-hover:scale-110 transition-transform">
                  <svg
                    className="w-12 h-12 text-white/80"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            )}
          </div>

          {/* Card 3: 1200+ Hiring Partners */}
          <InfoCard className="bg-card border border-border animate-fade-in-delay-3 md:col-span-1 lg:row-span-1">
            <h3 className="text-4xl font-bold text-primary">1200+</h3>
            <p className="mt-1 text-foreground/80">
              hiring partners, including MAANG companies
            </p>
          </InfoCard>

          {/* Card 4: 12 International Internships */}
          <InfoCard className="bg-primary text-primary-foreground animate-fade-in-delay-4 md:col-span-1 lg:col-span-1 w-auto">
            <h3 className="text-4xl font-bold">12</h3>
            <p className="mt-1">
              students secured international internships in places like
              Singapore, Germany.
            </p>
          </InfoCard>

          {/* Card 5: 10+ Startups */}
          <InfoCard className="relative overflow-hidden bg-card border border-border animate-fade-in-delay-5 md:col-span-2 lg:col-span-3">
            <div className="relative z-10">
              <h3 className="text-4xl font-bold text-primary">10+</h3>
              <p className="mt-1 text-foreground/80">
                Startups incubated in Innovation Hub, one featured on Shark
                Tank.
              </p>
            </div>
            <WavePattern />
          </InfoCard>
        </div>
      </div>
    </section>
  );
};
