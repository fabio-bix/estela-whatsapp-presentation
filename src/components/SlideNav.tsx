import { slides } from '../data/slides';

interface SlideNavProps {
  currentSlide: number;
  onNavigate: (index: number) => void;
}

export function SlideNav({ currentSlide, onNavigate }: SlideNavProps) {
  return (
    <nav className="slide-nav flex h-full w-64 shrink-0 flex-col border-r border-border bg-surface">
      <div className="border-b border-border p-5">
        <div className="text-xs font-bold uppercase tracking-widest text-text-muted">
          Projeto Estela
        </div>
        <div className="mt-1 text-sm font-semibold text-brand">
          WhatsApp API Tradeoffs
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <ul className="space-y-1">
          {slides.map((slide, i) => {
            const isActive = i === currentSlide;
            const Icon = slide.icon;
            return (
              <li key={slide.id}>
                <button
                  onClick={() => onNavigate(i)}
                  className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all ${
                    isActive
                      ? 'bg-surface-2 text-text-primary'
                      : 'text-text-muted hover:bg-surface-2/50 hover:text-text-secondary'
                  }`}
                >
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-xs font-bold transition-colors ${
                      isActive ? 'text-white' : 'bg-surface-2 text-text-muted group-hover:text-text-secondary'
                    }`}
                    style={isActive ? { backgroundColor: slide.accentColor } : undefined}
                  >
                    {isActive ? <Icon size={14} /> : i + 1}
                  </div>
                  <span className="text-xs font-medium truncate">{slide.shortTitle}</span>
                  {isActive && (
                    <div
                      className="ml-auto h-5 w-0.5 rounded-full"
                      style={{ backgroundColor: slide.accentColor }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-border p-4 text-center text-xs text-text-muted">
        {currentSlide + 1} / {slides.length}
      </div>
    </nav>
  );
}
