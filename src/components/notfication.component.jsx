import React from 'react';

const NOTIFICATIONS = [
  { 
    text: "Early Bird registration for Spring Semester is now open! Click here to register.", 
    url: "https://www.college-register.edu/spring",
    target: "_blank" 
  },
  { 
    text: "New deadline for Scholarship Applications is October 15th. Apply now!", 
    url: "/admissions/scholarships" 
  }, 
  { text: "Mandatory orientation for all first-year students on September 30th at 10 AM in the Auditorium." },
  { text: "Campus-wide network maintenance scheduled for this Friday from 6 PM to 10 PM." },
  { 
    text: "Results for the End-of-Semester Examinations are now available on the Student Portal.", 
    url: "https://portal.mycollege.edu",
    target: "_blank"
  },
  { text: "Join the Robotics Club info session on Monday at 4 PM in the Science Building." },
];

const renderNotification = (note, key) => {
    const isLink = !!note.url;
        const icon = isLink ? (
        <svg className="w-4 h-4 inline-block mr-2 align-text-bottom text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7l5 5m0 0l-5 5m5-5H6"></path>
        </svg>
    ) : (
        <span className="mr-3 text-primary">•</span>
    );

    const textClasses = isLink 
        ? "text-primary font-bold hover:underline hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-200 cursor-pointer" 
        : "text-foreground/80 font-medium";

    const content = (
        <span className={`flex-shrink-0 text-sm tracking-wide whitespace-nowrap ${textClasses}`}>
            {icon}
            {note.text}
        </span>
    );

    if (isLink) {
        return (
            <a 
                key={key} 
                href={note.url} 
                target={note.target} 
                rel={note.target === "_blank" ? "noopener noreferrer" : undefined}
                className="flex-shrink-0" 
                onClick={() => console.log(`Navigating to: ${note.url}`)}
            >
                {content}
            </a>
        );
    } else {
        return (
            <div key={key} className="flex-shrink-0">
                {content}
            </div>
        );
    }
};

export const CollegeNotificationMarquee = () => {
  const content = (
    <div className="flex space-x-16 min-w-full py-1 items-center">
      {/* Primary content block */}
      {NOTIFICATIONS.map((note, index) => renderNotification(note, `p-${index}`))}
      
      {/* Duplicated content block for seamless looping */}
      {NOTIFICATIONS.map((note, index) => renderNotification(note, `s-${index}`))}
    </div>
  );
  return (
    <div className="bg-card w-full shadow-lg overflow-hidden relative marquee-container border-b border-border">
      <div 
        className="flex notfication-marquee hover:paused"
        style={{ width: `${NOTIFICATIONS.length * 2 * 400}px` }} 
      >
        {content}
      </div>
    </div>
  );
};