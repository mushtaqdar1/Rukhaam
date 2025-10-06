import React, { useState, useEffect, useRef } from "react";

// --- ICONS ---
const ArrowLeftIcon = ({ className }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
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
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);

// --- TEAM DATA ---
const teamMembers = [
  { name: "Raja Aijaz Ali ", title: "Chairman", imgSrc: "https://kcet.edu.in/wp-content/uploads/2025/04/Mr.Raja-Aijaz-Ali-Retd.-IPS-Chairman-of-the-College.jpg" },
  { name: "Er.Minad Ajaz", title: "Director KCET ", imgSrc: "https://kcet.edu.in/wp-content/uploads/2025/04/minadajaz-min.jpg" },
  { name: "Dr. Syed Jalal Ahmad", title: "Principal, Kashmir College of Engineering and Technology ", company: "Phd in Electroncis", imgSrc: "https://kcet.edu.in/wp-content/uploads/2025/05/Dr.Syed-Jalal-Ahmad-Principal-KCET-scaled.jpg" },
  { name: "Shivank Agrawal", title: "Sr. SDE Intern ", imgSrc: "https://i.imgur.com/example4.jpg" },
  { name: "John Doe", title: "Lead Engineer",  imgSrc: "https://i.imgur.com/example5.jpg" },
  { name: "Jane Smith", title: "Product Manager", imgSrc: "https://i.imgur.com/example6.jpg" },
];

// --- TEAM CARD ---
const TeamMemberCard = ({ member }) => (
  <div className="relative flex-shrink-0 w-full bg-card border border-border/50 rounded-2xl p-6 text-center overflow-hidden card-hover">
    {/* Background Grid */}
    <div
      className="absolute inset-0 bg-transparent"
      style={{
        backgroundImage:
          "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(to right, hsl(var(--border)) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
        opacity: 0.1,
      }}
    ></div>

    {/* Glow */}
    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-48 h-48 bg-primary/20 rounded-full blur-3xl"></div>

    <div className="relative z-10">
      <img
        src={member.imgSrc}
        alt={member.name}
        className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-card"
      />
      <h3 className="mt-4 text-xl font-bold text-foreground">{member.name}</h3>
      <p className="text-foreground/80 mt-1">{member.title}</p>
    </div>
  </div>
);

// --- SLIDER ---
export const MeetTheTeamSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const sliderRef = useRef(null);

  const totalPages = Math.ceil(teamMembers.length / itemsPerPage);

  // Responsive items per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setItemsPerPage(1);
      else if (window.innerWidth < 1024) setItemsPerPage(2);
      else setItemsPerPage(3);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reset index when itemsPerPage changes
  useEffect(() => setCurrentIndex(0), [itemsPerPage]);

  const goToPrevious = () => setCurrentIndex((prev) => (prev === 0 ? totalPages - 1 : prev - 1));
  const goToNext = () => setCurrentIndex((prev) => (prev === totalPages - 1 ? 0 : prev + 1));
  const goToPage = (pageIndex) => setCurrentIndex(pageIndex);

  return (
    <section className="bg-background py-24">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">Meet the Team Behind SST</h2>
        <p className="mt-2 text-foreground/60 max-w-2xl mx-auto">
          Entrepreneurs and A-builders who've scaled global-first companies and SST - bringing real-world insight to shape tomorrow's tech leaders.
        </p>
      </div>

      <div className="container mt-12 relative">
        <div className="overflow-hidden" ref={sliderRef}>
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {Array.from({ length: totalPages }).map((_, pageIndex) => (
              <div
                key={pageIndex}
                className="w-full flex-shrink-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 px-4 sm:px-1"
              >
                {teamMembers
                  .slice(pageIndex * itemsPerPage, (pageIndex + 1) * itemsPerPage)
                  .map((member) => (
                    <TeamMemberCard key={member.name} member={member} />
                  ))}
              </div>
            ))}
          </div>
        </div>

        {/* Arrows */}
        <button
          onClick={goToPrevious}
          className="absolute top-1/2 left-0 sm:-left-4 -translate-y-1/2 z-10 bg-card p-3 lg:p-4 rounded-full shadow-lg border border-border/50 hover:bg-primary/10 transition-all"
          aria-label="Previous Team Member"
        >
          <ArrowLeftIcon className="w-5 h-5 lg:w-6 lg:h-6 text-foreground" />
        </button>
        <button
          onClick={goToNext}
          className="absolute top-1/2 right-0 sm:-right-4 -translate-y-1/2 z-10 bg-card p-3 lg:p-4 rounded-full shadow-lg border border-border/50 hover:bg-primary/10 transition-all"
          aria-label="Next Team Member"
        >
          <ArrowRightIcon className="w-5 h-5 lg:w-6 lg:h-6 text-foreground" />
        </button>
      </div>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {Array.from({ length: totalPages }).map((_, pageIndex) => (
          <button
            key={pageIndex}
            onClick={() => goToPage(pageIndex)}
            className={`w-3 h-3 rounded-full transition-colors ${
              currentIndex === pageIndex ? "bg-primary scale-110" : "bg-border/50 hover:bg-border"
            }`}
            aria-label={`Go to page ${pageIndex + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
