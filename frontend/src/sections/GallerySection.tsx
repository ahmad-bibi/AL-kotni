import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '../components/SectionHeading';
import PhotoCube from '../components/PhotoCube';
import { galleryImages } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export default function GallerySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isMobile = typeof window !== 'undefined' && window.innerWidth <= 768;

  const cubeImages = galleryImages.slice(0, 6);
  const staticImages = galleryImages.slice(6);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || isMobile) return;

    const ctx = gsap.context(() => {
      gsap.from(section.querySelectorAll('.gallery-item'), {
        opacity: 0,
        y: 40,
        duration: 0.6,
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
  }, [isMobile]);

  if (isMobile) {
    // Mobile: flat 2x3 image grid
    return (
      <section
        id="gallery"
        ref={sectionRef}
        className="py-20 md:py-28"
        style={{ backgroundColor: 'var(--warm-cream)' }}
      >
        <div className="max-w-[1280px] mx-auto px-8">
          <SectionHeading eyebrow="Gallery" title="Moments in Cotton" />
          <div className="grid grid-cols-2 gap-4 mt-12">
            {galleryImages.map((img, i) => (
              <div key={i} className="gallery-item rounded-xl overflow-hidden" style={{ aspectRatio: '3/4' }}>
                <img
                  src={img}
                  alt={`Gallery image ${i + 1}`}
                  className="w-full h-full object-cover active:scale-[0.98] transition-transform"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="py-20 md:py-28"
      style={{ backgroundColor: 'var(--warm-cream)' }}
    >
      <div className="max-w-[1280px] mx-auto px-8">
        <SectionHeading eyebrow="Gallery" title="Moments in Cotton" />

        {/* 2x2 Grid: Photo Cube + Static Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {/* Top-left: Photo Cube */}
          <div className="gallery-item flex items-center justify-center bg-cotton-white rounded-2xl p-8 min-h-[400px]">
            <PhotoCube images={cubeImages} />
          </div>

          {/* Top-right: Static Image */}
          <div className="gallery-item rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <img
              src={staticImages[0]}
              alt="Gallery"
              className="w-full h-full object-cover transition-all duration-300 hover:scale-[1.03] hover:brightness-105"
              loading="lazy"
            />
          </div>

          {/* Bottom-left: Static Image */}
          <div className="gallery-item rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <img
              src={staticImages[1]}
              alt="Gallery"
              className="w-full h-full object-cover transition-all duration-300 hover:scale-[1.03] hover:brightness-105"
              loading="lazy"
            />
          </div>

          {/* Bottom-right: Static Image */}
          <div className="gallery-item rounded-2xl overflow-hidden" style={{ aspectRatio: '4/3' }}>
            <img
              src={staticImages[2]}
              alt="Gallery"
              className="w-full h-full object-cover transition-all duration-300 hover:scale-[1.03] hover:brightness-105"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
