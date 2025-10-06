import React from "react";
import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
const FooterLink = ({ to, type = "scroll", children }) => {
  const commonClasses =
    "text-gray-400 hover:text-white transition-colors duration-300 block mb-3 text-sm";

  return type === "scroll" ? (
    <HashLink smooth to={to} className={commonClasses}>
      {children}
    </HashLink>
  ) : (
    <Link to={to} className={commonClasses}>
      {children}
    </Link>
  );
};

const LinkedInIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.59-11.018-3.714v-2.155z"></path>
  </svg>
);
const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.269.058 2.163.248 2.943.553.78.305 1.455.73 2.122 1.398s.73 1.342 1.093 2.122c.305.78.495 1.674.553 2.943.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.058 1.269-.248 2.163-.553 2.943-.305.78-.73 1.455-1.398 2.122s-1.342 1.093-2.122 1.398c-.78.305-1.674.495-2.943.553-1.265.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.269-.058-2.163-.248-2.943-.553-.78-.305-1.455-.73-2.122-1.398s-.73-1.342-1.093-2.122c-.305-.78-.495-1.674-.553-2.943-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85c.058-1.269.248-2.163.553-2.943.305-.78.73-1.455 1.398-2.122s1.342-1.093 2.122-1.398c.78-.305 1.674-.495 2.943-.553C8.354 2.175 8.74 2.163 12 2.163m0-2.163C8.74 0 8.333.014 7.053.072 2.694.296.296 2.694.072 7.053.014 8.333 0 8.74 0 12s.014 3.667.072 4.947c.224 4.359 2.622 6.757 6.981 6.981C8.333 23.986 8.74 24 12 24s3.667-.014 4.947-.072c4.359-.224 6.757-2.622 6.981-6.981.058-1.28.072-1.687.072-4.947s-.014-3.667-.072-4.947C21.306 2.694 18.908.296 14.547.072 13.268.014 12.86 0 12 0zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.324c-2.31 0-4.188-1.878-4.188-4.188s1.878-4.188 4.188-4.188 4.188 1.878 4.188 4.188-1.878 4.188-4.188 4.188zm4.949-10.324c-.734 0-1.33.596-1.33 1.33s.596 1.33 1.33 1.33 1.33-.596 1.33-1.33-.596-1.33-1.33-1.33z"></path>
  </svg>
);
const FacebookIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
  >
    <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"></path>
  </svg>
);

export const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-20 pb-10 mt-5">
      <div className="container">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center md:text-left">
          {/* Column 1: Logo and Contact */}
          <div className="flex flex-col items-center md:items-start">
            <HashLink to="/#home"
            smooth>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="https://kcet.edu.in/wp-content/uploads/2025/04/kcet-logo-header.png"
                alt="KCET Logo"
                className="rounded-full"
              />
            </div>
            </HashLink>
            <p className="text-gray-300 text-sm mb-6 max-w-xs">
              Engineering Futures, Innovating Today.
            </p>
            <p className="font-semibold text-gray-200 mb-2">+91 9822161942</p>
            <p className="font-semibold text-gray-200">info@kcet.edu.in</p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-6 tracking-wide">
              QUICK LINKS
            </h3>
            <FooterLink to="/#home" type="scroll">
              Home
            </FooterLink>
            <FooterLink to="/#About" type="scroll">
              About
            </FooterLink>
            <FooterLink to="/#facilities" type="scroll">
              Facilities
            </FooterLink>
          </div>

          {/* Column 3: Useful Links */}
          <div>
            <h3 className="font-bold text-base mb-6 tracking-wide">
              USEFUL LINKS
            </h3>
            <FooterLink to="/#projectsBystudents" type="scroll">
              Projects By Students & Faculty
            </FooterLink>
            <FooterLink to="/#branches" type="scroll">
              Courses
            </FooterLink>
            <FooterLink to="/register" type="route">
              Register Yourself
            </FooterLink>
          </div>

          {/* Column 4: Courses */}
          <div>
            <h3 className="font-bold text-base mb-6 tracking-wide">COURSES</h3>
            <FooterLink to="/#contact" type="scroll">
              Contact
            </FooterLink>
            <FooterLink to="/#ourteam" type="scroll">
              Faculty
            </FooterLink>
            <FooterLink to="/#events" type="scroll">
              Events, Awards & Achievements
            </FooterLink>
          </div>
        </div>

        {/* Social Media and Copyright */}
        <div className="mt-20 border-t border-gray-700 pt-8 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
          <p className="order-2 sm:order-1 mt-4 sm:mt-0">
            &copy; {new Date().getFullYear()} KCET. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6 order-1 sm:order-2">
            <a href="#" className="text-gray-400 hover:text-white">
              <LinkedInIcon />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <InstagramIcon />
            </a>
            <a href="#" className="text-gray-400 hover:text-white">
              <FacebookIcon />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
