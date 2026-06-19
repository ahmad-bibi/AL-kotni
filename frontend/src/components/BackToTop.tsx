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
      className={`
        fixed z-[9999] 
        w-11 h-11 
        rounded-full 
        flex items-center justify-center 
        transition-all duration-300 
        hover:scale-105 
        focus:outline-none 
        focus:ring-2 focus:ring-[#D4A853] focus:ring-offset-2
      `}
      style={{
        bottom: '32px',
        right: '32px',
        backgroundColor: '#D4A853', // اللون الذهبي
        color: '#FFFFFF',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(20px)',
        pointerEvents: visible ? 'auto' : 'none',
        boxShadow: visible ? '0 4px 16px rgba(212, 168, 83, 0.4)' : 'none',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = '#5D3A1A'; // اللون الغامق
        (e.currentTarget as HTMLElement).style.transform = 'scale(1.1)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundColor = '#D4A853';
        (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
      }}
      aria-label="Back to top"
    >
      <ArrowUp size={20} strokeWidth={2.5} />
    </button>
  );
}