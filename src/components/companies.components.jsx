import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
const companyLogos = [
  { name: 'Adobe', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/Adobe_logo_and_wordmark_%282017%29.svg/640px-Adobe_logo_and_wordmark_%282017%29.svg.png' },
  { name: 'Flipkart', src: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Flipkart_Logo_as_of_2025.png?20250531062438' },
  { name: 'Meta', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/640px-Meta_Platforms_Inc._logo.svg.png' },
  { name: 'Amazon', src: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg' },
  { name: 'PayPal', src: 'https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg' },
  { name: 'Target', src: 'https://1000logos.net/wp-content/uploads/2017/06/Target-logo-1.png' },
  { name: 'Walmart', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Walmart_logo_%282008%29.svg/1199px-Walmart_logo_%282008%29.svg.png?20250802041146' },
  { name: 'Microsoft', src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
  { name: 'Zomato', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bd/Zomato_Logo.svg/640px-Zomato_Logo.svg.png' },
  { name: 'Google', src: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  { name: 'Paytm', src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Paytmbank-logo.4ba3db09.svg/640px-Paytmbank-logo.4ba3db09.svg.png' },
  { name: 'Razorpay', src: 'https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg' },
];
export const TrackRecordSection = () => {
  return (
    <section className="bg-background  transition-colors duration-300 py-24">
      <div className="container text-center">
        {/* Main Heading */}
        <p className="text-foreground/70 text-sm font-semibold tracking-widest uppercase opacity-0 animate-fade-in">
          Expertise that Delivers
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2 opacity-0 animate-fade-in-delay-1">
          <Typewriter
                            words={[
                              'Our Proven Track Record',
                            ]}
                            loop={true}
                            cursor
                            cursorStyle="|"
                            typeSpeed={60}
                            deleteSpeed={40}
                            delaySpeed={1500}
                          />
        </h2>
        {/* Sub-heading */}
        <div className="mt-10 flex items-center justify-center opacity-0 animate-fade-in-delay-2">
          <div className="w-16 h-px bg-border mx-4"></div> {/* Decorative line */}
          <p className="text-foreground/60 text-xs uppercase tracking-wider font-medium">
            Our Alumni Work At*
          </p>
          <div className="w-16 h-px bg-border mx-4"></div> {/* Decorative line */}
        </div>
        {/* Company Logos Grid */}
        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-0 animate-fade-in-delay-3">
          {companyLogos.map((logo) => (
            <div key={logo.name} className="p-2 flex justify-center items-center h-full">
              <img
                src={logo.src}
                alt={`${logo.name} Logo`}
                className="h-8 sm:h-10 w-auto object-contain  transition-all duration-300"
                draggable="false"
              />
            </div>
          ))}
        </div>
        {/* "Other Companies" Button */}
        <div className="mt-12 opacity-0 animate-fade-in-delay-4">
          <button className="bg-card border border-border text-foreground/80 font-medium py-3 px-8 rounded-full shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
            <span className='text-primary'>+1200</span> other companies
          </button>
        </div>
        {/* Disclaimer */}
        <p className="mt-16 text-foreground/50 text-xs opacity-0 animate-fade-in-delay-4">
          *Outcomes through our KCEAT'S Academy & DSML Program
        </p>
      </div>
    </section>
  );
};