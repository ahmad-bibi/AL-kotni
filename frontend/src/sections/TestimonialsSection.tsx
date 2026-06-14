import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import OilCanvas from '../components/OilCanvas';
import { testimonials } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const isPausedRef = useRef(false);
  const autoSlideRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scrollToIndex = useCallback((index: number) => {
    const slider = sliderRef.current;
    if (!slider) return;
    const cardWidth = 384; // 360 + 24 gap
    slider.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    setActiveDot(index);
  }, []);

  // Auto-slide
  useEffect(() => {
    autoSlideRef.current = setInterval(() => {
      if (!isPausedRef.current) {
        setActiveDot((prev) => {
          const next = (prev + 1) % testimonials.length;
          scrollToIndex(next);
          return next;
        });
      }
    }, 5000);

    return () => {
      if (autoSlideRef.current) clearInterval(autoSlideRef.current);
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, [scrollToIndex]);

  const handleManualScroll = () => {
    isPausedRef.current = true;
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    pauseTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
    }, 10000);
  };

  // Scroll animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll('.testimonial-card-wrapper'), {
        opacity: 0,
        y: 30,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 md:py-32 overflow-hidden"
    >
      {/* Oil Canvas Background */}
      <OilCanvas />

      {/* Content */}
      <div className="relative z-10 max-w-[1280px] mx-auto px-8">
        <SectionHeading eyebrow="Testimonials" title="Words from Our Cotton Family" />

        {/* Testimonial Slider */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto pb-4"
          style={{
            scrollSnapType: 'x mandatory',
            scrollbarWidth: 'thin',
            scrollbarColor: 'var(--golden-wheat) var(--light-mocha)',
          }}
          onScroll={handleManualScroll}
          onTouchStart={handleManualScroll}
        >
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="testimonial-card-wrapper"
              style={{ scrollSnapAlign: 'start' }}
            >
              <TestimonialCard {...t} />
            </div>
          ))}
        </div>

        {/* Navigation Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: activeDot === i ? 'var(--golden-wheat)' : 'var(--light-mocha)',
                transform: activeDot === i ? 'scale(1.3)' : 'scale(1)',
              }}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
