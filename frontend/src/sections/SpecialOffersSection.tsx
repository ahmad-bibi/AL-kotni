import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calc = () => {
      const diff = targetDate.getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };
    calc();
    const interval = setInterval(calc, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

export default function SpecialOffersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  // Set target to 30 days from now
  const targetDate = useRef(new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)).current;
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll('.animate-offer'), {
        opacity: 0,
        y: 30,
        duration: 0.7,
        stagger: 0.12,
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

  const timeUnits = [
    { value: days, label: 'Days' },
    { value: hours, label: 'Hours' },
    { value: minutes, label: 'Minutes' },
    { value: seconds, label: 'Seconds' },
  ];

  return (
    <section ref={sectionRef} className="py-16 px-4 md:px-8">
      <div
        className="max-w-[1280px] mx-auto rounded-3xl overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, hsl(38, 70%, 75%), hsl(38, 60%, 88%))',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8 md:p-16 items-center">
          {/* Text Content */}
          <div>
            <span
              className="animate-offer inline-block font-body font-semibold text-[0.6875rem] uppercase tracking-[0.1em] rounded-pill px-4 py-1.5 mb-6"
              style={{ background: 'var(--cotton-white)', color: 'var(--golden-wheat)' }}
            >
              Limited Time Offer
            </span>
            <h2
              className="animate-offer font-heading font-medium leading-[1.15] mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--dark-espresso)' }}
            >
              Summer Cotton Collection — 30% Off
            </h2>
            <p
              className="animate-offer font-body text-[0.9375rem] leading-[1.7] mb-8"
              style={{ color: 'var(--muted-espresso)' }}
            >
              Refresh your wardrobe with our breathable summer essentials. From lightweight shirts to airy dresses, experience the cool comfort of pure organic cotton. Sale ends soon — don&apos;t miss out.
            </p>

            {/* Countdown Timer */}
            <div className="animate-offer flex flex-wrap gap-3 mb-8">
              {timeUnits.map((unit, i) => (
                <div key={unit.label} className="flex items-center gap-3">
                  <div
                    className="rounded-xl text-center px-5 py-4"
                    style={{ background: 'var(--cotton-white)', minWidth: '80px' }}
                  >
                    <span
                      className="font-heading font-semibold text-[2rem] block leading-none"
                      style={{ color: 'var(--dark-espresso)' }}
                    >
                      {String(unit.value).padStart(2, '0')}
                    </span>
                    <span
                      className="font-body font-medium text-[0.6875rem] uppercase tracking-[0.1em] mt-1 block"
                      style={{ color: 'var(--muted-espresso)' }}
                    >
                      {unit.label}
                    </span>
                  </div>
                  {i < timeUnits.length - 1 && (
                    <span className="font-heading font-semibold text-[1.5rem]" style={{ color: 'var(--dark-espresso)', opacity: 0.4 }}>
                      :
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="animate-offer">
              <a href="#collection" className="btn-primary text-[1rem] px-10 py-4">
                Shop the Sale
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="animate-offer flex justify-center lg:justify-end">
            <img
              src="/assets/offer-img.jpg"
              alt="Summer Cotton Collection"
              className="rounded-2xl object-cover w-full max-w-md animate-float"
              style={{ boxShadow: '0 12px 40px rgba(44, 24, 16, 0.12)' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
