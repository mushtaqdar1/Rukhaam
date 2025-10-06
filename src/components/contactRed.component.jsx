import React from 'react';
import { Link } from 'react-router-dom';
import vrstudent from "../assets/vrstudent.webp"
const ArrowRightIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
  </svg>
);
export const CtaSection = () => {
  return (
    <section className="bg-background py-24">
      <div className="container">
        <div className="bg-[#111111] rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
            
            {/* Left Side: Text Content */}
            <div className="p-8 md:p-12 text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight opacity-0 animate-fade-in">
                Take the First Step towards becoming a part of the <span className="text-pink-500">Top 1%</span> of Software Engineers in the country!
              </h2>
              
              <div className="mt-8 opacity-0 animate-fade-in-delay-1">
                <Link
                  to="/register"
                  className="bg-pink-600 text-white font-bold text-lg px-8 py-3 rounded-lg flex items-center gap-2 mx-auto md:mx-0 hover:bg-pink-700 transition-all duration-300 shadow-lg hover:shadow-pink-500/30 transform hover:scale-105"
                >
                  <span>Apply Now</span>
                  <ArrowRightIcon className="w-5 h-5" />
                </Link> 
                <p className="mt-4 text-sm text-gray-400">
                  Admissions open for 2026 batch
                </p>
              </div>
            </div>
            {/* Right Side: Image */}
            <div className="relative w-full h-64 md:h-full min-h-[300px] opacity-0 animate-fade-in-delay-2">
              <img
                src= {vrstudent}
                alt="Student using a VR headset"
                className="absolute inset-0 w-full h-full object-cover"
              />
               {/* Gradient overlay for a smoother edge */}
              <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#111111] md:hidden"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};