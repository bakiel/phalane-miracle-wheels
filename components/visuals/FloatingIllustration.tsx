import React, { useEffect, useState, useRef } from 'react';

interface FloatingIllustrationProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number; // Parallax speed factor (e.g. 0.1 for slow, 0.5 for fast)
  direction?: 'up' | 'down';
}

const FloatingIllustration: React.FC<FloatingIllustrationProps> = ({ 
  src, 
  alt, 
  className = '', 
  speed = 0.1,
  direction = 'up'
}) => {
  const [offset, setOffset] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const { top } = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Only animate when near viewport
      if (top < windowHeight && top > -windowHeight) {
         // Calculate offset based on scroll position relative to element
         const yPos = window.scrollY * speed;
         setOffset(direction === 'up' ? -yPos : yPos);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed, direction]);

  return (
    <div 
      ref={ref}
      className={`absolute pointer-events-none transition-transform duration-100 ease-out z-10 ${className}`}
      style={{ transform: `translateY(${offset}px)` }}
    >
      <img 
        src={src} 
        alt={alt} 
        className="max-w-full h-auto drop-shadow-2xl animate-float-slow hover:scale-105 transition-transform duration-500"
      />
    </div>
  );
};

export default FloatingIllustration;