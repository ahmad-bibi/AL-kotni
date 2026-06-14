import { useEffect, useRef } from 'react';

const faceTransforms = [
  { transform: 'translateZ(125px)', width: 250, height: 380 },
  { transform: 'rotateY(180deg) translateZ(125px)', width: 250, height: 380 },
  { transform: 'rotateY(90deg) translateZ(125px)', width: 250, height: 380 },
  { transform: 'rotateY(-90deg) translateZ(125px)', width: 250, height: 380 },
  { transform: 'rotateX(90deg) translateZ(125px)', width: 250, height: 250 },
  { transform: 'rotateX(-90deg) translateZ(255px)', width: 250, height: 250 },
];

const overlayGradients = [
  'linear-gradient(180deg, transparent 40%, rgba(44,24,16,0.3))',
  'linear-gradient(180deg, transparent 40%, rgba(44,24,16,0.3))',
  'linear-gradient(180deg, transparent 40%, rgba(44,24,16,0.3))',
  'linear-gradient(180deg, transparent 40%, rgba(44,24,16,0.3))',
  'linear-gradient(0deg, transparent, hsla(38, 30%, 50%, 0.4))',
  'linear-gradient(180deg, hsla(38, 30%, 40%, 0.5), transparent)',
];

interface PhotoCubeProps {
  images: string[];
}

export default function PhotoCube({ images }: PhotoCubeProps) {
  const cubeRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<number>(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const currentRot = useRef({ rx: -15, ry: 20, rz: 0 });

  useEffect(() => {
    const cube = cubeRef.current;
    if (!cube) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      cube.style.transform = 'translateZ(-150px) rotateX(-15deg) rotateY(20deg)';
      return;
    }

    let t = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = e.clientY / window.innerHeight;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = 0.5;
      mouseRef.current.y = 0.5;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);
      t += 0.01;

      // Mouse-influenced target
      const rxTarget = -15 + (30 - (-15)) * mouseRef.current.y;
      const ryTarget = -30 + (-30 - 50) * mouseRef.current.x;

      // Sinusoidal wobble
      const rx = rxTarget + 2 * Math.sin(t);
      const ry = ryTarget + 2 * Math.cos(t);
      const rz = (ryTarget - currentRot.current.ry) * 2;

      // Lerp
      currentRot.current.rx += (rx - currentRot.current.rx) * 0.1;
      currentRot.current.ry += (ry - currentRot.current.ry) * 0.1;
      currentRot.current.rz += (rz - currentRot.current.rz) * 0.1;

      cube.style.transform = `translateZ(-150px) rotateX(${currentRot.current.rx}deg) rotateY(${currentRot.current.ry}deg) rotateZ(${currentRot.current.rz}deg)`;
    };

    animate();

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="flex items-center justify-center"
      style={{
        width: '250px',
        height: '380px',
        perspective: '800px',
        perspectiveOrigin: '50% 50%',
      }}
    >
      <div
        ref={cubeRef}
        className="relative"
        style={{
          width: '250px',
          height: '380px',
          transformStyle: 'preserve-3d',
          transform: 'translateZ(-150px) rotateX(-15deg) rotateY(20deg)',
        }}
      >
        {faceTransforms.map((face, i) => (
          <div
            key={i}
            className="absolute overflow-hidden"
            style={{
              width: `${face.width}px`,
              height: `${face.height}px`,
              transform: face.transform,
              backfaceVisibility: 'hidden',
              borderRadius: '8px',
            }}
          >
            <img
              src={images[i]}
              alt=""
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0"
              style={{
                background: overlayGradients[i],
                mixBlendMode: 'overlay',
              }}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
