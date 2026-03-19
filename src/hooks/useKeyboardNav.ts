import { useEffect, useCallback } from 'react';

interface UseKeyboardNavOptions {
  currentSlide: number;
  totalSlides: number;
  onNavigate: (slide: number) => void;
}

export function useKeyboardNav({ currentSlide, totalSlides, onNavigate }: UseKeyboardNavOptions) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
          e.preventDefault();
          if (currentSlide < totalSlides - 1) onNavigate(currentSlide + 1);
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
          e.preventDefault();
          if (currentSlide > 0) onNavigate(currentSlide - 1);
          break;
        case 'Home':
          e.preventDefault();
          onNavigate(0);
          break;
        case 'End':
          e.preventDefault();
          onNavigate(totalSlides - 1);
          break;
      }
    },
    [currentSlide, totalSlides, onNavigate]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
}
