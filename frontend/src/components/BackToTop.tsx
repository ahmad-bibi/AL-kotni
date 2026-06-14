import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 600);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      className="fixed z-[999] w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
      style={{
        bottom: '32px',
        right: '32px',
        background: 'var(--golden-wheat)',
        color: 'var(--cotton-white)',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        pointerEvents: visible ? 'auto' : 'none',
        boxShadow: visible ? '0 4px 16px rgba(212, 168, 83, 0.3)' : 'none',
      }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--burnt-umber)'; }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = 'var(--golden-wheat)'; }}
      aria-label="Back to top"
    >
      <ArrowUp size={20} />
    </button>
  );
}
