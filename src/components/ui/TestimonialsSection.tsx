import React, { useRef } from 'react';
import GlossyButton from './GlossyButton';

// TypeScript interface for the data
interface Testimonial {
  id: number;
  name: string;
  date: string;
  rating: number;
  text: string;
  image: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Himanshu Thakur",
    date: "2 weeks ago",
    rating: 5,
    text: "Excellent service at Ziva Skin Care. The consultation was professional and well-structured, with personalized recommendations tailored to my skin concerns. The overall experience was smooth and satisfactory. Highly recommended.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    id: 2,
    name: "Sahil Dhingla",
    date: "2 weeks ago",
    rating: 5,
    text: "Very good acne treatment by Dr. Ankit Mittal. The results started showing within a few weeks and the staff is very supportive.",
    image: "https://randomuser.me/api/portraits/men/44.jpg"
  },
  {
    id: 3,
    name: "Anushka Sharma",
    date: "2 weeks ago",
    rating: 5,
    text: "Dr is highly knowledgeable and professional. The diagnosis was accurate, and the treatment plan was explained in detail. Truly a premium experience.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  }
];

const TestimonialsSection: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo =
        direction === 'left'
          ? scrollLeft - clientWidth
          : scrollLeft + clientWidth;

      scrollRef.current.scrollTo({
        left: scrollTo,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="bg-gradient-to-br from-[#F2E9D8] via-[#EADBCA] to-[#D9A577] py-16 px-6">

      <div className="flex flex-col lg:flex-row gap-12 items-start lg:items-stretch">
        {/* Left Stats Card */}
        <div className="w-full lg:w-1/4 bg-white p-6 lg:p-8 rounded-2xl shadow-sm border border-primary/10 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-slate-950 rounded-xl flex items-center justify-center mb-6 border border-primary">
            <span className="text-primary text-4xl font-bold">DRK</span>
          </div>

          <h3 className="text-slate-950 font-bold text-2xl mb-2">
            De Royal Core
          </h3>

          <div className="flex text-primary mb-3 text-2xl">
            {"★★★★★".split("").map((star, i) => (
              <span key={i}>{star}</span>
            ))}
          </div>

          <p className="text-gray-500 text-base mb-8">
            260 Google reviews
          </p>

          <GlossyButton className="w-full !py-4 !text-[12px] !min-h-0">
            Write a review
          </GlossyButton>
        </div>
        <div className="max-w-7xl mx-auto w-full flex-1 min-w-0 lg:pr-12">
          {/* Right Section */}
          <div className="w-full flex flex-col">
            {/* Header */}
            <div className="text-left mb-10">
              <p className="text-primary font-bold tracking-[3px] text-xs uppercase mb-2">
                Clients Testimonials
              </p>

              <h2 className="text-slate-950 text-3xl md:text-5xl font-bold relative inline-block pb-4">
                Client Experiences at De Royal Core
                <span className="absolute bottom-0 left-0 w-24 h-1.5 bg-primary rounded-full"></span>
              </h2>
            </div>

            <div className="relative group w-full flex-1 overflow-hidden">
              {/* Left Navigation Arrow */}
              <button
                onClick={() => scroll('left')}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-950 border border-gray-100 hover:bg-primary hover:text-white hover:border-primary transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Right Navigation Arrow */}
              <button
                onClick={() => scroll('right')}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-slate-950 border border-gray-100 hover:bg-primary hover:text-white hover:border-primary transition-all opacity-0 group-hover:opacity-100 hidden md:flex"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {/* Scroll Container */}
              <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8"
                style={{
                  scrollbarWidth: 'none',
                  msOverflowStyle: 'none'
                }}
              >
                {testimonials.map((review) => (
                  <div
                    key={review.id}
                    className="w-[300px] md:w-[400px] shrink-0 bg-white p-8 rounded-2xl shadow-sm border border-gray-100 snap-start relative flex flex-col"
                  >
                    {/* Card Header */}
                    <div className="flex items-center gap-4 mb-4">
                      <img
                        src={review.image}
                        alt={review.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />

                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-bold text-slate-950">
                            {review.name}
                          </h4>

                          <img
                            src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_Color_Icon.svg"
                            className="w-4 h-4"
                            alt="Google"
                          />
                        </div>

                        <p className="text-gray-400 text-xs">
                          {review.date}
                        </p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex text-primary text-sm">
                        {"★★★★★".split("").map((star, i) => (
                          <span key={i}>{star}</span>
                        ))}
                      </div>

                      <span className="bg-blue-100 p-0.5 rounded-full">
                        <svg
                          className="w-3 h-3 text-blue-600"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                        </svg>
                      </span>
                    </div>

                    {/* Review */}
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-4">
                      "{review.text}"
                    </p>

                    <button className="text-gray-400 font-bold text-xs hover:text-primary transition-colors uppercase tracking-wider">
                      Read more
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;