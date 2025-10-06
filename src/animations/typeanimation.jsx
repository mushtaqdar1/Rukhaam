import React from 'react';
import { TypeAnimation } from 'react-type-animation';

// This is a reusable wrapper component for the typing animation.
// It accepts the text to be typed and any additional styling classes.
export const TypingAnimation = ({ text, className }) => {
  return (
    <TypeAnimation
      sequence={[
        // Start with a short delay, then type the text.
        500,
        text,
      ]}
      wrapper="span" // The text will be rendered inside a <span> tag
      speed={50} // Adjust the typing speed (lower is faster)
      className={className} // Apply any classes passed from the parent
      cursor={true} // Show the blinking cursor
      repeat={0} // Do not repeat the animation
    />
  );
};

