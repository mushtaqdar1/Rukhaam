import React, { useState } from "react";
import { ReactPhotoSphereViewer } from "react-photo-sphere-viewer";
import { Typewriter } from "react-simple-typewriter";
const campusLocations = [
  { name: "Reception", image: "https://pannellum.org/images/alma.jpg" },
  { name: "Amphitheatre", image: "https://pannellum.org/images/bma-1.jpg" },
  { name: "Playing Area", image: "https://pannellum.org/images/bma-2.jpg" },
  { name: "Cafeteria", image: "https://pannellum.org/images/cerro-toco-0.jpg" },
  {
    name: "Huddle Area",
    image: "https://pannellum.org/images/cerro-toco-1.jpg",
  },
  {
    name: "Ideation Room",
    image:
      "https://pannellum.org/images/from-the-north-rim-of-the-grand-canyon.jpg",
  },
  {
    name: "Lab",
    image: "https://pannellum.org/images/golden-gate-bridge-san-francisco.jpg",
  },
];

export const CampusTour = () => {
  const [activeLocation, setActiveLocation] = useState(campusLocations[0]);

  return (
    <section className="bg-background py-24 " id="About">
      <div className="container max-w-5xl mx-auto text-center">
        {/* --- Section Heading --- */}
        <p className="text-foreground/70 text-sm font-semibold tracking-widest uppercase opacity-0 animate-fade-in">
          CAMPUS BREAKTHROUGH
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 opacity-0 animate-fade-in-delay-1">
          <Typewriter
            words={["Step Into KCEAT"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </h2>

        {/* --- Location Navigation --- */}
        <nav className="mt-8 flex items-center justify-center flex-wrap gap-2 opacity-0 animate-fade-in-delay-2">
          {campusLocations.map((location) => (
            <button
              key={location.name}
              onClick={() => setActiveLocation(location)}
              className={`px-4 py-2 text-sm font-medium rounded-full transition-colors duration-300 ${
                activeLocation.name === location.name
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card border border-border/50 text-foreground/80 hover:bg-border/20"
              }`}
            >
              {location.name}
            </button>
          ))}
        </nav>

        {/* --- Photo Sphere Viewer --- */}
        <div className="mt-8 aspect-video w-full rounded-2xl overflow-hidden shadow-2xl border border-border/20 opacity-0 animate-fade-in-delay-3">
          {activeLocation ? (
            <ReactPhotoSphereViewer
              key={activeLocation.name}
              src={activeLocation.image}
              height={"100%"}
              width={"100%"}
              littlePlanet={false}
              navbar={["zoom", "fullscreen", "caption"]}
              defaultZoomLvl={0}
              container={""}
            />
          ) : (
            <div className="w-full h-full bg-card flex items-center justify-center">
              <p className="text-foreground/60">
                Select a location to view the tour.
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6 opacity-0 animate-fade-in-delay-4">
          <div className="flex -space-x-4">
            <img
              src="https://placehold.co/40x40/ffffff/000000?text=S1"
              alt="Student 1"
              className="w-10 h-10 rounded-full border-2 border-background"
            />
            <img
              src="https://placehold.co/40x40/ffffff/000000?text=S2"
              alt="Student 2"
              className="w-10 h-10 rounded-full border-2 border-background"
            />
            <img
              src="https://placehold.co/40x40/ffffff/000000?text=S3"
              alt="Student 3"
              className="w-10 h-10 rounded-full border-2 border-background"
            />
          </div>
          <p className="text-foreground/80 sm:text-left max-w-md">
            In reality, Kceat is run by our students and we love co-creating the
            campus experience with them. Don't believe us? Listen to what they
            have to say.
          </p>
          <button className="cosmic-button">Experience Campus Life</button>
        </div>
      </div>
    </section>
  );
};
