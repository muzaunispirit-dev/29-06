import { useState, useEffect, useRef } from 'react';

export default function FloatingHintButton({ onClick, color }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [position, setPosition] = useState(() => {
    const saved = localStorage.getItem('hintButtonPosition');
    return saved ? JSON.parse(saved) : { x: 20, y: 20 };
  });
  
  const isDragging = useRef(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!isMobile) {
      localStorage.setItem('hintButtonPosition', JSON.stringify(position));
    }
  }, [position, isMobile]);

  const handleMouseDown = (e) => {
    if (isMobile) {
      onClick();
      return;
    }

    isDragging.current = false;
    const startX = e.clientX - position.x;
    const startY = e.clientY - position.y;

    const onMouseMove = (moveEvent) => {
      isDragging.current = true;
      const newX = Math.max(0, Math.min(window.innerWidth - 50, moveEvent.clientX - startX));
      const newY = Math.max(0, Math.min(window.innerHeight - 50, moveEvent.clientY - startY));
      setPosition({ x: newX, y: newY });
    };

    const onMouseUp = () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      if (!isDragging.current) onClick();
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  return (
    <button
      onMouseDown={handleMouseDown}
      onTouchStart={(e) => { if (isMobile) onClick(); }}
      style={{
        position: 'fixed',
        left: isMobile ? 20 : position.x,
        top: isMobile ? 20 : position.y,
        width: 56,
        height: 56,
        borderRadius: '50%',
        background: `linear-gradient(135deg, ${color}, #5c52e8)`,
        color: '#fff',
        border: 'none',
        boxShadow: '0 6px 12px rgba(0,0,0,0.3)',
        cursor: isMobile ? 'pointer' : 'grab',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 28,
        zIndex: 1000,
        transition: 'transform 0.2s, box-shadow 0.2s',
      }}
      onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
      onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
    >
      💡
    </button>
  );
}
