import React, { useState, useEffect } from 'react';
import { CARD_SLIDES } from '../utils/cardUtils';

export const CardVisualSlider: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % CARD_SLIDES.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative flex justify-center items-center w-full" id="heroVisual">
      <div className="w-full max-w-[360px] sm:max-w-[440px] md:max-w-[500px] lg:max-w-[560px] h-[220px] sm:h-[260px] md:h-[300px] lg:h-[330px] relative flex items-center justify-center animate-hero-float">
        {CARD_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.name}
              className={`absolute inset-0 flex items-center justify-center p-2 sm:p-3 transition-all duration-700 ease-in-out ${
                isActive
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 translate-y-4 pointer-events-none'
              }`}
            >
              <div className="w-full h-full flex flex-col items-center justify-center relative">
                <img
                  src={slide.image}
                  alt={slide.name}
                  referrerPolicy="no-referrer"
                  className="max-h-full max-w-full w-auto h-auto object-contain rounded-2xl shadow-[0_20px_50px_rgba(0,25,60,0.5)] border border-white/20"
                />
                <div className="mt-2.5 px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-white text-xs font-bold tracking-wide border border-white/20 shadow-sm">
                  {slide.name}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
