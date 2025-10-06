import React from 'react';

// --- SVG Icons (Self-contained, no dependencies needed) ---

const YouTubeIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21.582,6.186c-0.23-0.86-0.908-1.538-1.768-1.768C18.254,4,12,4,12,4S5.746,4,4.186,4.418 c-0.86,0.23-1.538,0.908-1.768,1.768C2,7.746,2,12,2,12s0,4.254,0.418,5.814c0.23,0.86,0.908,1.538,1.768,1.768 C5.746,20,12,20,12,20s6.254,0,7.814-0.418c0.861-0.23,1.538-0.908,1.768-1.768C22,16.254,22,12,22,12S22,7.746,21.582,6.186z M10,15.464V8.536L16,12L10,15.464z" />
  </svg>
);

const InstagramIcon = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <defs>
      <radialGradient id="instaGradientRetry" cx="0.3" cy="1.2" r="1.2">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <path fill="url(#instaGradientRetry)" d="M12 2.163c3.204 0 3.584.012 4.85.07 1.269.058 2.163.248 2.943.553.78.305 1.455.73 2.122 1.398s.73 1.342 1.093 2.122c.305.78.495 1.674.553 2.943.058 1.265.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.058 1.269-.248 2.163-.553 2.943-.305.78-.73 1.455-1.398 2.122s-1.342 1.093-2.122 1.398c-.78.305-1.674.495-2.943.553-1.265.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.269-.058-2.163-.248-2.943-.553-.78-.305-1.455-.73-2.122-1.398s-.73-1.342-1.093-2.122c-.305-.78-.495-1.674-.553-2.943-.058-1.265-.07-1.646-.07-4.85s.012-3.584.07-4.85c.058-1.269.248-2.163.553-2.943.305-.78.73-1.455 1.398-2.122s1.342-.73 2.122-1.093c.78-.305 1.674-.495 2.943-.553C8.354 2.175 8.74 2.163 12 2.163m0-2.163C8.74 0 8.333.014 7.053.072 2.694.296.296 2.694.072 7.053.014 8.333 0 8.74 0 12s.014 3.667.072 4.947c.224 4.359 2.622 6.757 6.981 6.981C8.333 23.986 8.74 24 12 24s3.667-.014 4.947-.072c4.359-.224 6.757-2.622 6.981-6.981.058-1.28.072-1.687.072-4.947s-.014-3.667-.072-4.947C21.306 2.694 18.908.296 14.547.072 13.268.014 12.86 0 12 0zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.162 6.162 6.162 6.162-2.759 6.162-6.162-2.759-6.162-6.162-6.162zm0 10.324c-2.31 0-4.188-1.878-4.188-4.188s1.878-4.188 4.188-4.188 4.188 1.878 4.188 4.188-1.878 4.188-4.188 4.188zm4.949-10.324c-.734 0-1.33.596-1.33 1.33s.596 1.33 1.33 1.33 1.33-.596 1.33-1.33-.596-1.33-1.33-1.33z"/>
  </svg>
);

export const SocialFollowSection = () => {
  return (
    <footer className="bg-background py-24 transition-colors duration-300"id='contact'>
      <div className="container text-center">
        {/* Section Heading */}
        <p className="text-foreground/70 text-sm font-semibold tracking-widest uppercase opacity-0 animate-fade-in">
          SOCIAL
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 opacity-0 animate-fade-in-delay-1">
          Follow Our Journey on Instagram & YouTube
        </h2>

        {/* Social Links */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-delay-2">
          
          {/* YouTube Button */}
          <a
            href="https://www.youtube.com/channel/UCAa7KlGcvL3g8txeIIcPQrA"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-card border border-border rounded-lg px-6 py-3 flex items-center justify-center gap-3 hover:bg-border/20 transition-colors duration-300"
          >
            <YouTubeIcon className="w-6 h-6 text-[#FF0000]" />
            <span className="font-medium text-foreground/80">@kcetofficial</span>
          </a>
          
          {/* Instagram Button */}
          <a
            href="https://www.instagram.com/kcetofficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-card border border-border rounded-lg px-6 py-3 flex items-center justify-center gap-3 hover:bg-border/20 transition-colors duration-300"
          >
            <InstagramIcon className="w-6 h-6" />
            <span className="font-medium text-foreground/80">@kcettofficial</span>
          </a>

        </div>

        {/* Footer Text */}
        <p className="mt-12 text-sm text-foreground/60 opacity-0 animate-fade-in-delay-3">
          Made with ❤️ by Rukhaam
        </p>
      </div>
    </footer>
  );
};
