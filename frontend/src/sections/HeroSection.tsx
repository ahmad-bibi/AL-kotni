// src/sections/HeroSection.tsx (backgroundImage بدون شفافية)
import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function HeroSection() {
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.from(textRef.current, {
  
      y: 50,
      duration: 1,
      delay: 0.3,
      ease: 'power3.out',
    });
  }, []);

  return (
    <section
      className="relative h-screen w-full bg-cover bg-center bg-no-repeat"
      style={{ 
        backgroundImage: "url('/assets/hero-img-1.jpg')",
        backgroundColor: 'transparent', // تأكد من عدم وجود لون خلفية
      }}
    >
      {/* لا تضع أي div إضافية هنا */}

      <div
        ref={textRef}
        className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4"
      >
        <h1 className="font-serif text-5xl md:text-7xl font-bold mb-4 tracking-wide" style={{ color: '#2C1810' }}>
          Al-<span style={{ color: '#D4A853' }}>Kotni</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light tracking-wide" style={{ color: '#8B7355' }}>
          Pure Cotton. Pure Comfort.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#collection"
            className="px-8 py-3 rounded-full font-semibold transition-all duration-300 shadow-lg bg-[#2C1810] text-white hover:bg-[#3D2418]"
          >
            Explore Collection
          </a>
          <a
            href="#about"
            className="px-8 py-3 rounded-full font-semibold transition-all duration-300 border-2 border-[#2C1810] text-[#2C1810] hover:bg-[#2C1810] hover:text-white"
          >
            Our Story
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
        <div className="w-6 h-10 rounded-full border-2 border-[#2C1810] flex justify-center">
          <div className="w-1 h-2 bg-[#2C1810] rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
}