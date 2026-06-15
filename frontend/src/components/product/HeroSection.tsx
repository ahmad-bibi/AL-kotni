// components/HeroSection.tsx
interface HeroSectionProps {
  title: string;
  description: string;
  imageUrl?: string;
}

export default function HeroSection({ 
  title, 
  description, 
  imageUrl = "/images/AL-kotni2.png" 
}: HeroSectionProps) {
  return (
    <div className="relative bg-[#2C1810] rounded-[40px] mx-4 sm:mx-6 lg:mx-8 mt-6 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#2C1810]/90 via-[#2C1810]/50 to-transparent z-10" />
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-64 sm:h-80 object-cover opacity-40"
      />
      <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 sm:px-12 lg:px-16">
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white mb-3 tracking-tight">
          {title}
        </h1>
        <p className="text-[#E8DFD0] text-base sm:text-lg max-w-xl">
          {description}
        </p>
      </div>
    </div>
  );
}