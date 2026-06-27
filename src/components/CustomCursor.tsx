import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [role="button"]')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full"
        animate={{
          x: mousePosition.x - 5,
          y: mousePosition.y - 5,
          scale: isHovering ? 2 : 1,
          backgroundColor: isHovering ? '#D6E6F2' : '#0F52BA',
          width: 10,
          height: 10,
        }}
        transition={{ type: 'spring', mass: 0.1, damping: 10, stiffness: 400 }}
        style={{ boxShadow: '0 0 12px rgba(15,82,186,0.8)' }}
      />

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9998] rounded-full border border-sapphire/70"
        animate={{
          x: mousePosition.x - 20,
          y: mousePosition.y - 20,
          scale: isHovering ? 1.6 : 1,
          width: 40,
          height: 40,
          borderColor: isHovering ? 'rgba(214,230,242,0.8)' : 'rgba(15,82,186,0.6)',
        }}
        transition={{ type: 'spring', mass: 0.3, damping: 18, stiffness: 180 }}
        style={{ boxShadow: isHovering ? '0 0 20px rgba(214,230,242,0.3)' : '0 0 10px rgba(15,82,186,0.2)' }}
      />
    </>
  );
}
