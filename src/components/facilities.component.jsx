import React, { useState } from 'react';
import libraryKceat from "../assets/libraryKceat.png"
// import canteen from "../assets/canteen.png"
const ArrowUpIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" />
    </svg>
);
const ArrowDownIcon = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
    </svg>
);
const FacilityIcons = {
    Library: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>,
    Canteen: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>,
    Transport: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.125-.504 1.125-1.125V14.25m-17.25 4.5v-1.875a3.375 3.375 0 013.375-3.375h9.75a3.375 3.375 0 013.375 3.375v1.875m-17.25 4.5L5.625 9h12.75L20.625 18.75M12 9v-3.75m0 3.75a3 3 0 01-3 3m3-3a3 3 0 003 3m-3-3V6.75m0-3h.008v.008H12v-.008z" /></svg>,
    Internet: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M8.288 15.038a5.25 5.25 0 017.424 0M5.136 12.006a8.25 8.25 0 0113.728 0M2.002 8.94a11.25 11.25 0 0119.996 0M12 21.75a1.5 1.5 0 01-1.5-1.5v-2.625a1.5 1.5 0 013 0v2.625a1.5 1.5 0 01-1.5 1.5z" /></svg>,
    Hall: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" /></svg>,
    Placements: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962A3.375 3.375 0 019 12.75a3.375 3.375 0 013.375-3.375S15.75 9 17.25 9" /></svg>,
    Default: ({ className }) => <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
};

const facilities = [
  { title: 'Spacious Library', description: 'Our well-stocked library offers a quiet and resourceful environment for students to study, research, and expand their knowledge with a vast collection of books and digital resources.', imgSrc: libraryKceat, icon: 'Library' },
  { title: 'Canteen', description: 'Our canteen offers a variety of healthy and delicious meals, snacks, and beverages. It provides a social space for students to relax and recharge during their breaks.', imgSrc:"https://kcet.edu.in/wp-content/uploads/2025/05/IMG_4801-e1747655091860.jpg", icon: 'Canteen' },
  { title: 'Transport Facility', description: 'We provide a convenient transport facility, enabling students to commute to and from the college with ease, ensuring their timely arrival and departure.', imgSrc: 'https:\/\/kcet.edu.in\/wp-content\/uploads\/2025\/05\/IMG_4798.jpg', icon: 'Transport' },
  { title: '100 Mbps Dedicated Internet', description: 'Our college provides a dedicated 100 Mbps high-speed internet connection and Wi-Fi coverage throughout the campus for seamless online access and collaboration.', imgSrc: 'https:\/\/kcet.edu.in\/wp-content\/uploads\/2025\/04\/pexels-pixabay-159304.jpg', icon: 'Internet' },
  { title: 'Multipurpose Hall', description: 'Our spacious multipurpose hall, equipped with modern audio-visual equipment, is suitable for seminars, workshops, cultural events, and academic presentations.', imgSrc: 'https:\/\/kcet.edu.in\/wp-content\/uploads\/2025\/05\/DSC09138-2-scaled.jpg', icon: 'Hall' },
  { title: 'Placement Cell', description: 'Our dedicated placement cell assists students in exploring career opportunities and securing placements in reputed organizations through workshops, training sessions, and recruitment drives.', imgSrc: 'https:\/\/kcet.edu.in\/wp-content\/uploads\/2025\/05\/DSC09232-scaled.jpg', icon: 'Placements' },
];

export const FacilitiesSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const activeFacility = facilities[currentIndex];
  
  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? facilities.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = () => {
    const isLastSlide = currentIndex === facilities.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  };

  const progressHeight = currentIndex > 0 ? `${(currentIndex / (facilities.length - 1)) * 100}%` : '0%';

  return (
    <section className="bg-background py-24" id="facilities">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">Campus Facilities</h2>
          <p className="mt-2 text-foreground/60">State-of-the-art infrastructure to support student success.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-16 items-start">
          
          {/* Left Column: Main Display */}
          <div className="lg:col-span-2">
            <div className="bg-card border border-border/70 rounded-2xl p-4 shadow-lg sticky top-32">
              <div className="aspect-video rounded-xl overflow-hidden mb-4">
                <img src={activeFacility.imgSrc} alt={activeFacility.title} className="w-full h-full object-cover"/>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2 px-2">{activeFacility.title}</h3>
              <p className="text-foreground/80 px-2">{activeFacility.description}</p>
            </div>
          </div>

          {/* Right Column: Vertical Timeline Navigation with Arrows */}
          <div className="lg:col-span-1">
            <div className="flex flex-col items-center">
                {/* Up Arrow Button */}
                <button 
                    onClick={goToPrevious}
                    className="mb-4 bg-card border border-border rounded-full p-2 hover:bg-primary/10 transition-colors"
                    aria-label="Previous Facility"
                >
                    <ArrowUpIcon className="w-6 h-6 text-foreground" />
                </button>

                <div className="relative">
                    <div className="absolute left-6 top-6 bottom-6 w-0.5 bg-border/30" aria-hidden="true"></div>
                    <div 
                        className="absolute left-6 top-6 w-0.5 bg-primary transition-all duration-500 ease-out" 
                        style={{ height: progressHeight }}
                        aria-hidden="true"
                    ></div>
                    <div className="space-y-4">
                    {facilities.map((facility, index) => {
                        const Icon = FacilityIcons[facility.icon] || FacilityIcons.Default;
                        const isActive = currentIndex === index;
                        const isCompleted = currentIndex > index;

                        return (
                        <div key={index} className="flex items-center gap-3 cursor-pointer" onClick={() => setCurrentIndex(index)}>
                            <div className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                                isActive ? 'bg-primary border-primary scale-110 shadow-lg' : isCompleted ? 'bg-primary/50 border-primary/50' : 'bg-card border-border/50'
                            }`}>
                            <Icon className={`w-6 h-6 ${isActive || isCompleted ? 'text-white' : 'text-foreground/60'}`} />
                            </div>
                            <h4 className={`font-bold transition-colors ${isActive ? 'text-primary' : 'text-foreground'}`}>
                            {facility.title}
                            </h4>
                        </div>
                        );
                    })}
                    </div>
                </div>
                
                {/* Down Arrow Button */}
                <button 
                    onClick={goToNext}
                    className="mt-4 bg-card border border-border rounded-full p-2 hover:bg-primary/10 transition-colors"
                    aria-label="Next Facility"
                >
                    <ArrowDownIcon className="w-6 h-6 text-foreground" />
                </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
