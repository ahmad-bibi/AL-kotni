import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface StatCounterProps {
  value: number;
  suffix: string;
  label: string;
}

export default function StatCounter({ value, suffix, label }: StatCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: value,
            duration: 2,
            ease: 'power2.out',
            onUpdate: () => setDisplayValue(Math.round(obj.val)),
          });
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center">
      <span
        className="font-heading font-semibold block"
        style={{
          fontSize: 'clamp(2.5rem, 5vw, 4rem)',
          color: 'var(--golden-wheat)',
        }}
      >
        {displayValue}{suffix}
      </span>
      <span
        className="font-body font-medium text-[0.8125rem] uppercase tracking-[0.12em] mt-2 block"
        style={{ color: 'var(--muted-espresso)' }}
      >
        {label}
      </span>
    </div>
  );
}
