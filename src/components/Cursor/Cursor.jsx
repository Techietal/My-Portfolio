import React, { useEffect, useRef, useState } from 'react';
import './Cursor.css';

const Cursor = () => {
  const dotRef = useRef(null);
  const outlineRef = useRef(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isHidden, setIsHidden] = useState(true);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setIsHidden(false);
      mousePos.current = { x: e.clientX, y: e.clientY };
      
      const target = e.target;
      setIsPointer(
        window.getComputedStyle(target).cursor === 'pointer' ||
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button')
      );
    };

    const handleMouseLeave = () => setIsHidden(true);
    const handleMouseEnter = () => setIsHidden(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseenter', handleMouseEnter);

    const animate = () => {
      // Softer interpolation for a "floating" feel
      // Outline lerp: 0.1 (slower, smoother trail)
      // Dot lerp: 0.35 (snappy but slightly softened)
      const outlineLerp = 0.1;
      const dotLerp = 0.35;

      // Current positions for the dot and outline
      if (!cursorPos.current.dot) cursorPos.current.dot = { x: mousePos.current.x, y: mousePos.current.y };
      
      cursorPos.current.dot.x += (mousePos.current.x - cursorPos.current.dot.x) * dotLerp;
      cursorPos.current.dot.y += (mousePos.current.y - cursorPos.current.dot.y) * dotLerp;
      
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * outlineLerp;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * outlineLerp;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${cursorPos.current.dot.x}px, ${cursorPos.current.dot.y}px) translate(-50%, -50%)`;
      }
      if (outlineRef.current) {
        outlineRef.current.style.transform = `translate(${cursorPos.current.x}px, ${cursorPos.current.y}px) translate(-50%, -50%)`;
      }

      requestAnimationFrame(animate);
    };

    const animationId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseenter', handleMouseEnter);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div 
        ref={dotRef}
        className={`cursor-dot ${isHidden ? 'hidden' : ''}`} 
      />
      <div 
        ref={outlineRef}
        className={`cursor-outline ${isHidden ? 'hidden' : ''} ${isPointer ? 'hover' : ''}`} 
      />
    </>
  );
};

export default Cursor;
