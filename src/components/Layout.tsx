import { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Printer, Menu, X, Maximize, Minimize } from 'lucide-react';
import { SlideNav } from './SlideNav';
import { SlideTransition } from './SlideTransition';
import { useKeyboardNav } from '../hooks/useKeyboardNav';
import { slides } from '../data/slides';

import Slide01Cover from '../slides/Slide01_Cover';
import Slide02Agenda from '../slides/Slide02_Agenda';
import Slide03Context from '../slides/Slide02_Context';
import Slide04OfficialAPI from '../slides/Slide03_OfficialAPI';
import Slide05EvolutionAPI from '../slides/Slide04_EvolutionAPI';
import Slide06OtherOptions from '../slides/Slide05_OtherOptions';
import Slide07Comparison from '../slides/Slide06_Comparison';
import Slide08Recommendation from '../slides/Slide07_Recommendation';
import Slide09TwilioDeepDive from '../slides/Slide09_TwilioDeepDive';
import Slide10References from '../slides/Slide09_References';

const slideComponents = [
  Slide01Cover,
  Slide02Agenda,
  Slide03Context,
  Slide04OfficialAPI,
  Slide05EvolutionAPI,
  Slide06OtherOptions,
  Slide07Comparison,
  Slide08Recommendation,
  Slide09TwilioDeepDive,
  Slide10References,
];

export function Layout() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const prevSlide = useRef(0);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().then(() => setIsFullscreen(true));
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false));
    }
  }, []);

  const navigate = (index: number) => {
    if (index === currentSlide) return;
    setDirection(index > currentSlide ? 1 : -1);
    prevSlide.current = currentSlide;
    setCurrentSlide(index);
    setSidebarOpen(false);
  };

  useKeyboardNav({
    currentSlide,
    totalSlides: slides.length,
    onNavigate: navigate,
  });

  const SlideComponent = slideComponents[currentSlide];

  return (
    <div className="flex h-full w-full bg-bg">
      {/* Mobile sidebar toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="fixed left-4 top-4 z-50 rounded-lg bg-surface p-2 text-text-secondary lg:hidden"
      >
        {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 transform transition-transform lg:relative lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <SlideNav currentSlide={currentSlide} onNavigate={navigate} />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <div className="slide-content flex-1 overflow-y-auto">
          <SlideTransition slideKey={currentSlide} direction={direction}>
            <div className="h-full p-6 lg:p-10">
              <SlideComponent />
            </div>
          </SlideTransition>
        </div>

        {/* Bottom bar */}
        <div className="bottom-bar flex items-center justify-between border-t border-border bg-surface px-6 py-3">
          <button
            onClick={() => currentSlide > 0 && navigate(currentSlide - 1)}
            disabled={currentSlide === 0}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ChevronLeft size={14} />
            Anterior
          </button>

          <div className="flex items-center gap-4">
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => navigate(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === currentSlide
                      ? 'w-6 bg-brand'
                      : 'w-1.5 bg-border hover:bg-text-muted'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-medium tabular-nums text-text-muted">
              {currentSlide + 1} / {slides.length}
            </span>
            <div className="flex items-center gap-1">
              <button
                onClick={toggleFullscreen}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-text-muted transition-colors hover:bg-surface-2 hover:text-text-secondary"
                title={isFullscreen ? 'Sair do fullscreen (F11)' : 'Fullscreen (F11)'}
              >
                {isFullscreen ? <Minimize size={12} /> : <Maximize size={12} />}
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-xs text-text-muted transition-colors hover:bg-surface-2 hover:text-text-secondary"
                title="Imprimir / Exportar PDF"
              >
                <Printer size={12} />
              </button>
            </div>
          </div>

          <button
            onClick={() =>
              currentSlide < slides.length - 1 && navigate(currentSlide + 1)
            }
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-surface-2 hover:text-text-primary disabled:opacity-30 disabled:hover:bg-transparent"
          >
            Próximo
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
