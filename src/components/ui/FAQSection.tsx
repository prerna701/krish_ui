import React, { useState } from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Who will treat my skin condition at De Royal Core?",
    answer: "At De Royal Core, all treatments are performed or supervised by PGI-qualified dermatologists with extensive experience in medical and aesthetic dermatology."
  },
  {
    question: "Is De Royal Core a specialised dermatology clinic in Mohali?",
    answer: "Yes. Ziva is a dedicated dermatology and laser skin clinic in Mohali, offering evidence-based treatment for skin, hair, and nail conditions using world-class technology."
  },
  {
    question: "Are laser treatments performed at the clinic safe?",
    answer: "Absolutely. We use US-FDA approved laser technologies. Our procedures are non-invasive, safe for all skin types, and performed under strict medical protocols."
  },
  {
    question: "Can I consult a dermatologist for both skin and hair problems?",
    answer: "Yes, our experts specialize in both Trichology (hair) and Dermatology (skin). We provide comprehensive solutions for hair loss, scalp issues, and various skin diseases."
  },
  {
    question: "Is consultation necessary before treatment?",
    answer: "Yes, we believe in a customized approach. A prior consultation allows our doctors to analyze your skin type and concerns to recommend the most effective treatment plan."
  }
];

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(1); // Defaulting second item open as per your image

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="flex min-h-screen items-center bg-cream px-6 py-12 sm:min-h-[100svh] lg:py-16">
      <div className="max-w-4xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-8 lg:mb-10">
          <h2 className="text-slate-950 text-3xl md:text-4xl font-bold relative inline-block">
            Frequently Asked Questions
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-20 h-1 bg-primary rounded-full"></span>
          </h2>
        </div>

        {/* Accordion Container */}
        <div className="space-y-3">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className="overflow-hidden border border-primary/10 rounded-lg transition-all duration-300"
              >
                {/* Question Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className={`w-full flex items-center justify-between gap-4 p-4 text-left transition-all duration-300 md:p-5 ${isOpen
                      ? 'bg-slate-950 text-primary'
                      : 'bg-cream/50 text-slate-950 hover:bg-cream'
                    }`}
                >
                  <span className="font-bold text-sm md:text-base tracking-tight">
                    {item.question}
                  </span>

                  {/* Chevron Icon */}
                  <svg
                    className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180 text-primary' : 'text-gray-400'}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Answer Body (Animated Height) */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                >
                  <div className="overflow-hidden">
                    <div className="p-4 text-sm md:text-base text-gray-700 bg-white leading-relaxed border-t border-primary/10 md:p-5">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
