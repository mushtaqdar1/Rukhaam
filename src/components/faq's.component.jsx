import React, { useState } from 'react';

// --- Data for the FAQ section ---
const faqData = [
  {
    question: 'Is this a Fully-Residential Program?',
    answer: 'Yes, this is a fully-residential program. All students are required to stay in the provided accommodation to foster a collaborative and immersive learning environment.'
  },
  {
    question: "Who can apply for the Scaler School of Technology's UG Programme?",
    answer: 'Students who have completed or are currently in their final year of 12th grade (or equivalent) with Mathematics as a compulsory subject are eligible to apply.'
  },
  {
    question: 'What is the selection process for Scaler School of Technology?',
    answer: 'The selection process consists of an online entrance exam followed by a personal interview. We look for strong problem-solving skills and a passion for technology.'
  },
  {
    question: 'Will I be able to pursue a master\'s degree later, take competitive exams or apply for further education later?',
    answer: 'Absolutely. The undergraduate degree is recognized and equivalent to B.Tech degrees from other accredited universities, making you eligible for all higher education opportunities and competitive exams.'
  },
  {
    question: 'What is the fee structure of the 4-year programme?',
    answer: 'The detailed fee structure, including tuition, accommodation, and other charges, is available on our official admissions page. We also offer various scholarships and financial aid options.'
  },
];

// --- Reusable Accordion Item Component ---
const AccordionItem = ({ item, isOpen, onClick }) => {
  return (
    <div className="border border-border/70 rounded-lg mb-4 ">
      <button
        onClick={onClick}
        className="w-full flex justify-between items-center p-5 text-left"
      >
        <h3 className="font-semibold text-foreground">{item.question}</h3>
        <span className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : 'rotate-0'}`}>
          <svg className="w-5 h-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="p-5 pt-0 text-foreground/80 text-left">
          {item.answer}
        </div>
      </div>
    </div>
  );
};

// --- Main FAQ Section Component ---
export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-background py-24">
      <div className="container max-w-3xl mx-auto text-center">
        <p className="text-foreground/70 text-sm font-semibold tracking-widest uppercase">
          FAQS
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-2">
          Frequently Asked Questions
        </h2>
        
        <div className="mt-12">
          {faqData.map((item, index) => (
            <AccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onClick={() => handleToggle(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};