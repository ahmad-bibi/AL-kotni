import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/SectionHeading';
import StatCounter from '../components/StatCounter';
import { stats } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const image = imageRef.current;
    const text = textRef.current;
    if (!section || !image || !text) return;

    const ctx = gsap.context(() => {
      gsap.from(image, {
        opacity: 0,
        x: -40,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none none',
        },
      });

      gsap.from(text.querySelectorAll('.animate-item'), {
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
      id="about"
      ref={sectionRef}
      style={{ backgroundColor: 'var(--soft-linen)' }}
      className="py-20 md:py-28"
    >
      <div
        className="max-w-[1280px] mx-auto rounded-3xl p-8 md:p-16 lg:p-20"
        style={{ backgroundColor: 'var(--cotton-white)' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div ref={imageRef}>
            <img
              src="/assets/about-img.jpg"
              alt="Al-Kotni family in their cotton workshop"
              className="w-full h-auto rounded-2xl object-cover"
              style={{ boxShadow: '0 12px 40px rgba(44, 24, 16, 0.1)', maxHeight: '600px' }}
            />
          </div>

          {/* Text */}
          <div ref={textRef}>
            <div className="animate-item">
              <SectionHeading eyebrow="Our Story" title="Handwoven with Love, Worn with Pride" align="left" />
            </div>
            <p className="animate-item font-body text-[0.9375rem] leading-[1.7]" style={{ color: 'var(--muted-espresso)' }}>
              For three generations, the Al-Kotni family has been crafting pure cotton garments that honor both tradition and modern comfort. What began as a small weaving workshop in 1987 has grown into a beloved boutique, yet our commitment remains the same — every thread chosen by hand, every garment finished with care.
            </p>
            <p className="animate-item font-body text-[0.9375rem] leading-[1.7] mt-6" style={{ color: 'var(--muted-espresso)' }}>
              We believe cotton is more than fabric. It is the warmth of a mother&apos;s embrace, the comfort of home, the quiet luxury of natural fibers against your skin.
            </p>
            <div className="animate-item mt-8">
              <span className="btn-secondary">Read Our Story</span>
            </div>
          </div>
        </div>

        {/* Statistics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-16" style={{ borderTop: '1px solid var(--light-mocha)' }}>
          {stats.map((stat) => (
            <StatCounter key={stat.label} value={stat.value} suffix={stat.suffix} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
}
