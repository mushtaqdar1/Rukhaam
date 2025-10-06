import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { leaders } from "../data/data";

const marqueeLeaders = [...leaders, ...leaders];

const CARD_TOTAL_SIZE_PX = 256 + 32;
const MARQUEE_TOTAL_WIDTH_PX = marqueeLeaders.length * CARD_TOTAL_SIZE_PX;

const LeaderCard = ({ leader }) => (
  <div className="flex-shrink-0 w-64 mx-4 bg-card border border-border rounded-xl shadow-md overflow-hidden">
    <div className="h-68">
      <img
        className="w-full h-full object-cover"
        src={leader.imgSrc}
        alt={`Portrait of ${leader.name}`}
        draggable="false"
      />
    </div>
    <div className="p-4 text-left">
      <h3 className="text-lg font-bold text-foreground">{leader.name}</h3>
      <p className="text-sm text-foreground/80">{leader.bio}</p>
    </div>
  </div>
);

export const TechLeadersMarquee = () => {
  return (
    <section
      className="bg-background transition-colors duration-300 py-24"
      id="ourteam"
    >
      <div className="container text-center">
        <p className="text-foreground/70 text-sm font-semibold tracking-widest uppercase opacity-0 animate-fade-in">
          Future-Proof Curriculum
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 opacity-0 animate-fade-in-delay-1">
          <Typewriter
            words={["Built And Delivered By Best Teachers"]}
            loop={true}
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </h2>
      </div>

      {/* Marquee */}
      <div className="mt-12 w-full overflow-hidden group relative marquee-container">
        <div
          className="flex animate-marquee group-hover:paused"
          style={{ width: `${MARQUEE_TOTAL_WIDTH_PX}px` }}
        >
          {marqueeLeaders.map((leader, index) => (
            <LeaderCard key={index} leader={leader} />
          ))}
        </div>
      </div>
    </section>
  );
};
