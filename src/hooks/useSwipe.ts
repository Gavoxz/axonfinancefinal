import { useRef, useState } from 'react';

interface SwipeReturn {
  dx: number;
  isOpen: boolean;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: () => void;
  close: () => void;
}

/**
 * Provides swipe-to-reveal gesture state for transaction rows.
 * Swipe left > 55px to reveal edit/delete actions.
 */
export function useSwipe(): SwipeReturn {
  const startX = useRef(0);
  const [dx, setDx] = useState(0);
  const [isOpen, setIsOpen] = useState(false);

  const onTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
  };

  const onTouchMove = (e: React.TouchEvent) => {
    const delta = e.touches[0].clientX - startX.current;
    setDx(Math.max(-96, Math.min(0, delta)));
  };

  const onTouchEnd = () => {
    const open = dx < -48;
    setIsOpen(open);
    setDx(open ? -96 : 0);
  };

  const close = () => {
    setIsOpen(false);
    setDx(0);
  };

  return { dx, isOpen, onTouchStart, onTouchMove, onTouchEnd, close };
}
