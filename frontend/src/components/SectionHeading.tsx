interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  align?: 'left' | 'center';
}

export default function SectionHeading({ eyebrow, title, align = 'center' }: SectionHeadingProps) {
  return (
    <div className={`mb-16 max-w-2xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <span className="section-label">{eyebrow}</span>
      <h2
        className="font-heading font-medium mt-4 leading-[1.15]"
        style={{
          fontSize: 'clamp(2rem, 4vw, 3.5rem)',
          color: 'var(--dark-espresso)',
        }}
      >
        {title}
      </h2>
    </div>
  );
}
