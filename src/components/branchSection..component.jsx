import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { Link } from "react-router-dom"; // Import Link for navigation

const departments = [
  {
    name: "Computer Science & Engineering",
    intake: 90,
    icon: "code",
  },
  {
    name: "Artificial Intelligence & ML",
    intake: 90,
    icon: "brain",
  },
  {
    name: "information And Technology",
    intake: 90,
    icon: "brain",
  },
  {
    name: "Electronics & Communication",
    intake: 90,
    icon: "chip",
  },
  {
    name: "Mechanical Engineering",
    intake: 90,
    icon: "gear",
  },
  {
    name: "Civil Engineering",
    intake: 90,
    icon: "building",
  },
];

const DepartmentIcons = {
  code: ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M14.25 9.75L16.5 12l-2.25 2.25m-4.5 0L7.5 12l2.25-2.25M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z"
      />
    </svg>
  ),
  brain: ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.572L16.5 21.75l-.398-1.178a3.375 3.375 0 00-2.455-2.455L12.75 18l1.178-.398a3.375 3.375 0 002.455-2.455l.398-1.178.398 1.178a3.375 3.375 0 002.455 2.455l1.178.398-1.178.398a3.375 3.375 0 00-2.455 2.455z"
      />
    </svg>
  ),
  chip: ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 21v-1.5M15.75 3v1.5m0 16.5v-1.5m3.75-12H18m-12 0h-1.5m15 3.75H18m-12 0h-1.5m15 3.75H18M9 12l-3.75 3.75M15.75 12l-3.75 3.75M9 12l3.75 3.75M15.75 12l3.75 3.75M9 12l-3.75-3.75m3.75 3.75l3.75-3.75m-3.75 3.75l3.75 3.75m-3.75-3.75l3.75-3.75"
      />
    </svg>
  ),
  gear: ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9.594 3.94c.09-.542.56-1.007 1.11-.996h2.592c.55-.011 1.02.454 1.11.996.09.542-.234 1.056-.732 1.258l-1.116.42a1.125 1.125 0 01-1.258 0l-1.116-.42c-.498-.202-.822-.716-.732-1.258z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 21a9 9 0 100-18 9 9 0 000 18z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 12.75a3 3 0 100-6 3 3 0 000 6z"
      />
    </svg>
  ),
  building: ({ className }) => (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={1.5}
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21"
      />
    </svg>
  ),
};

const DepartmentCard = ({ department }) => {
  const Icon = DepartmentIcons[department.icon];
  
  // Function to create a URL-safe slug from the department name
  const departmentSlug = department.name
    .toLowerCase()
    .replace(/ & /g, '-and-') // Replace ' & ' with '-and-'
    .replace(/ /g, '-');      // Replace spaces with hyphens

  return (
    <div id="branches" className="bg-card border border-border/70 py-24 rounded-2xl p-6 text-left transition-all duration-300 hover:shadow-xl hover:border-primary/50 hover:-translate-y-1">
      <div className="mb-4">
        {Icon && <Icon className="w-10 h-10 text-primary" />}
      </div>
      <h3 className="text-xl font-bold text-foreground h-16">
        {department.name}
      </h3>
      <div className="mt-4 pt-4 border-t border-border/30">
        <p className="text-sm text-foreground/60 font-medium">
          INTAKE CAPACITY
        </p>
        <p className="text-lg font-semibold text-foreground">
          {department.intake} Students
        </p>
      </div>
      
      {/* UPDATED LINK: Use Link to navigate to the dynamic department page */}
      <Link
        to={`/department/${departmentSlug}`}
        state={{ departmentName: department.name }} // Pass the full name to the destination page
        className="mt-6 inline-block text-sm font-bold text-primary hover:underline"
      >
        Learn More →
      </Link>
    </div>
  );
};

export const DepartmentsSection = () => {
  return (
    <section className="bg-background">
      <div className="container text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Our Departments
        </h2>
        <p className="mt-2 text-foreground/60">
          <Typewriter
            words={["Explore The Core Branches Of Engineering We Offer "]}
            loop={1}
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {departments.map((dept, index) => (
            <div
              key={index}
              className={`opacity-0 animate-fade-in-delay-${(index % 3) + 1}`}
            >
              <DepartmentCard department={dept} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};