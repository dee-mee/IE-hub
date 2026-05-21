import { useState, useEffect, useCallback } from "react";
import { X, RotateCcw, Settings } from "lucide-react";

interface A11yState {
  contrast: "none" | "invert" | "dark" | "light";
  highlightLinks: boolean;
  biggerText: boolean;
  textSpacing: boolean;
  pauseAnimations: boolean;
  hideImages: boolean;
  dyslexia: boolean;
  largeCursor: boolean;
  tooltips: boolean;
  lineHeight: boolean;
  textAlign: "none" | "left" | "center" | "right";
  saturation: "none" | "low" | "high" | "grayscale";
  oversized: boolean;
  position: "right" | "left";
}

const DEFAULT: A11yState = {
  contrast: "none",
  highlightLinks: false,
  biggerText: false,
  textSpacing: false,
  pauseAnimations: false,
  hideImages: false,
  dyslexia: false,
  largeCursor: false,
  tooltips: false,
  lineHeight: false,
  textAlign: "none",
  saturation: "none",
  oversized: false,
  position: "right",
};

function applyState(s: A11yState) {
  const root = document.documentElement;
  const body = document.body;

  // Contrast — three modes
  root.classList.remove("a11y-contrast-invert", "a11y-contrast-dark", "a11y-contrast-light");
  if (s.contrast !== "none") root.classList.add(`a11y-contrast-${s.contrast}`);

  // Highlight links
  root.classList.toggle("a11y-highlight-links", s.highlightLinks);

  // Bigger text
  root.style.fontSize = s.biggerText ? "120%" : "";

  // Text spacing
  root.classList.toggle("a11y-text-spacing", s.textSpacing);

  // Pause animations
  root.classList.toggle("a11y-pause-animations", s.pauseAnimations);

  // Hide images
  root.classList.toggle("a11y-hide-images", s.hideImages);

  // Dyslexia font
  root.classList.toggle("a11y-dyslexia", s.dyslexia);

  // Large cursor
  root.classList.toggle("a11y-large-cursor", s.largeCursor);

  // Tooltips (show title attrs as visible tooltips via CSS)
  root.classList.toggle("a11y-tooltips", s.tooltips);

  // Line height
  root.classList.toggle("a11y-line-height", s.lineHeight);

  // Text align
  root.classList.remove("a11y-align-left", "a11y-align-center", "a11y-align-right");
  if (s.textAlign !== "none") root.classList.add(`a11y-align-${s.textAlign}`);

  // Saturation
  root.classList.remove("a11y-sat-low", "a11y-sat-high", "a11y-sat-grayscale");
  if (s.saturation !== "none") root.classList.add(`a11y-sat-${s.saturation}`);
}

const FEATURE_ICONS: Record<string, string> = {
  contrast: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 1 0 20V2z" fill="currentColor" stroke="none"/></svg>`,
  highlightLinks: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  biggerText: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><text x="2" y="18" font-size="14" stroke="none" fill="currentColor" font-family="serif">T</text><text x="10" y="20" font-size="20" stroke="none" fill="currentColor" font-family="serif">T</text></svg>`,
  textSpacing: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h16M4 10h16M4 14h16M4 18h16"/><path d="M9 6v12M15 6v12" stroke-dasharray="2 2"/></svg>`,
  pauseAnimations: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><line x1="10" y1="9" x2="10" y2="15"/><line x1="14" y1="9" x2="14" y2="15"/></svg>`,
  hideImages: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="3" x2="21" y2="21"/><path d="M8.5 8.5l7 7"/></svg>`,
  dyslexia: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><text x="2" y="18" font-size="18" stroke="none" fill="currentColor" font-family="serif" font-weight="bold">Df</text></svg>`,
  largeCursor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4l6 18 3-7 7-3L4 4z"/></svg>`,
  tooltips: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
  lineHeight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="5" x2="21" y2="5"/><line x1="3" y1="10" x2="21" y2="10"/><line x1="3" y1="19" x2="21" y2="19"/><path d="M8 14l4 4 4-4"/></svg>`,
  textAlign: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="10" x2="15" y2="10"/><line x1="3" y1="14" x2="21" y2="14"/><line x1="3" y1="18" x2="12" y2="18"/></svg>`,
  saturation: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>`,
};

interface FeatureButtonProps {
  label: string;
  iconKey: string;
  active: boolean;
  onClick: () => void;
  activeClass?: string;
}

function FeatureButton({ label, iconKey, active, onClick, activeClass }: FeatureButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      title={label}
      className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border-2 text-center transition-all cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${
        active
          ? (activeClass ?? "border-yellow-400 bg-yellow-50 text-yellow-900")
          : "border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50 text-gray-700"
      }`}
    >
      <span
        className="w-8 h-8 flex items-center justify-center"
        dangerouslySetInnerHTML={{ __html: FEATURE_ICONS[iconKey] }}
      />
      <span className="text-xs font-medium leading-tight">{label}</span>
    </button>
  );
}

export function A11yToolbar() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<A11yState>(DEFAULT);
  const [showPositionMenu, setShowPositionMenu] = useState(false);

  const update = useCallback((patch: Partial<A11yState>) => {
    setState(prev => {
      const next = { ...prev, ...patch };
      applyState(next);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setState(DEFAULT);
    applyState(DEFAULT);
  }, []);

  // Keyboard shortcut CTRL+U
  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.ctrlKey && e.key === "u") {
        e.preventDefault();
        setOpen(prev => !prev);
      }
      if (e.key === "Escape" && open) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  // Apply stored state on mount
  useEffect(() => {
    applyState(state);
  }, []);

  const contrastCycle = () => {
    const cycle: Array<A11yState["contrast"]> = ["none", "invert", "dark", "light"];
    const next = cycle[(cycle.indexOf(state.contrast) + 1) % cycle.length];
    update({ contrast: next });
  };

  const contrastLabel = state.contrast === "invert"
    ? "Invert Colors"
    : state.contrast === "dark"
    ? "Dark Contrast"
    : state.contrast === "light"
    ? "Light Contrast"
    : "Contrast +";

  const textAlignCycle = () => {
    const cycle: Array<A11yState["textAlign"]> = ["none", "left", "center", "right"];
    const next = cycle[(cycle.indexOf(state.textAlign) + 1) % cycle.length];
    update({ textAlign: next });
  };

  const saturationCycle = () => {
    const cycle: Array<A11yState["saturation"]> = ["none", "high", "low", "grayscale"];
    const next = cycle[(cycle.indexOf(state.saturation) + 1) % cycle.length];
    update({ saturation: next });
  };

  const positionClass = state.position === "left" ? "left-6" : "right-6";

  if (state.position === "none" as unknown as string) return null;

  const widgetSize = state.oversized ? "w-80" : "w-64";
  const btnSize = state.oversized ? "text-sm" : "text-xs";

  return (
    <div
      className={`fixed bottom-6 z-50 flex flex-col items-end gap-2 ${positionClass} ${state.position === "left" ? "items-start" : "items-end"}`}
      role="region"
      aria-label="Accessibility toolbar"
    >
      {open && (
        <div
          className={`${widgetSize} bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto`}
          role="dialog"
          aria-modal="true"
          aria-label="Accessibility Menu"
        >
          {/* Header */}
          <div className="bg-yellow-400 px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-black rounded-full flex items-center justify-center">
                <svg className="w-4 h-4 text-yellow-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <circle cx="12" cy="5" r="2"/>
                  <path d="M12 8c-3 0-5 2-5 5h2c0-1.7 1.3-3 3-3s3 1.3 3 3h2c0-3-2-5-5-5z"/>
                  <path d="M9 14l-2 6h2l1.5-4 1.5 1.5L13.5 16l1.5 4h2l-2-6H9z"/>
                </svg>
              </div>
              <span className="font-bold text-black text-sm">Accessibility Menu</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="text-xs bg-black/10 text-black px-1.5 py-0.5 rounded font-mono hidden sm:inline">CTRL+U</kbd>
              <button onClick={() => setOpen(false)} aria-label="Close accessibility menu" className="w-7 h-7 bg-black rounded-full flex items-center justify-center hover:bg-black/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white">
                <X className="w-4 h-4 text-yellow-400" />
              </button>
            </div>
          </div>

          {/* Oversized toggle */}
          <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-100 flex-shrink-0">
            <span className="text-sm text-gray-700 font-medium">Oversized Widget</span>
            <button
              role="switch"
              aria-checked={state.oversized}
              onClick={() => update({ oversized: !state.oversized })}
              className={`relative inline-flex w-11 h-6 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 ${state.oversized ? "bg-yellow-400" : "bg-gray-200"}`}
              aria-label="Toggle oversized widget"
            >
              <span className={`inline-block w-4 h-4 bg-white rounded-full shadow transition-transform ${state.oversized ? "translate-x-6" : "translate-x-1"}`} />
            </button>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-2 gap-2 p-3 flex-1">
            <FeatureButton label={contrastLabel} iconKey="contrast" active={state.contrast !== "none"} onClick={contrastCycle} />
            <FeatureButton label="Highlight Links" iconKey="highlightLinks" active={state.highlightLinks} onClick={() => update({ highlightLinks: !state.highlightLinks })} />
            <FeatureButton label="Bigger Text" iconKey="biggerText" active={state.biggerText} onClick={() => update({ biggerText: !state.biggerText })} />
            <FeatureButton
              label={`Text Spacing${state.textSpacing ? " ✓" : ""}`}
              iconKey="textSpacing"
              active={state.textSpacing}
              onClick={() => update({ textSpacing: !state.textSpacing })}
            />
            <FeatureButton label="Pause Animations" iconKey="pauseAnimations" active={state.pauseAnimations} onClick={() => update({ pauseAnimations: !state.pauseAnimations })} />
            <FeatureButton label="Hide Images" iconKey="hideImages" active={state.hideImages} onClick={() => update({ hideImages: !state.hideImages })} />
            <FeatureButton label="Dyslexia Friendly" iconKey="dyslexia" active={state.dyslexia} onClick={() => update({ dyslexia: !state.dyslexia })} />
            <FeatureButton label="Cursor" iconKey="largeCursor" active={state.largeCursor} onClick={() => update({ largeCursor: !state.largeCursor })} />
            <FeatureButton label="Tooltips" iconKey="tooltips" active={state.tooltips} onClick={() => update({ tooltips: !state.tooltips })} />
            <FeatureButton label="Line Height" iconKey="lineHeight" active={state.lineHeight} onClick={() => update({ lineHeight: !state.lineHeight })} />
            <FeatureButton
              label={`Text Align${state.textAlign !== "none" ? ` (${state.textAlign})` : ""}`}
              iconKey="textAlign"
              active={state.textAlign !== "none"}
              onClick={textAlignCycle}
            />
            <FeatureButton
              label={`Saturation${state.saturation !== "none" ? ` (${state.saturation})` : ""}`}
              iconKey="saturation"
              active={state.saturation !== "none"}
              onClick={saturationCycle}
            />
          </div>

          {/* Reset */}
          <div className="px-3 pb-3 flex-shrink-0">
            <button
              onClick={reset}
              className="w-full flex items-center justify-center gap-2 bg-yellow-400 hover:bg-yellow-300 text-black font-semibold py-2.5 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-600"
              data-testid="button-reset-a11y"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              Reset All Accessibility Settings
            </button>
          </div>

          {/* Position */}
          <div className="border-t border-gray-100 px-4 py-3 flex-shrink-0">
            <button
              onClick={() => setShowPositionMenu(!showPositionMenu)}
              className="flex items-center gap-2 text-sm text-gray-700 font-medium hover:text-gray-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-400 rounded"
              aria-expanded={showPositionMenu}
            >
              <Settings className="w-4 h-4" aria-hidden="true" />
              Move/Hide Widget
              <svg className={`w-3 h-3 ml-1 transition-transform ${showPositionMenu ? "rotate-180" : ""}`} fill="none" viewBox="0 0 8 8" stroke="currentColor" aria-hidden="true">
                <path d="M1 2l3 3 3-3" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            {showPositionMenu && (
              <fieldset className="mt-3 space-y-2" aria-label="Widget position">
                <legend className="sr-only">Widget position</legend>
                {(["left", "right", "hide"] as const).map((pos) => (
                  <label key={pos} className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="widget-position"
                      value={pos}
                      checked={pos === "hide" ? false : state.position === pos}
                      onChange={() => {
                        if (pos === "hide") {
                          setOpen(false);
                          update({ position: "right" });
                        } else {
                          update({ position: pos });
                        }
                      }}
                      className="w-4 h-4 accent-yellow-500 focus:ring-2 focus:ring-yellow-400"
                    />
                    <span className="text-sm text-gray-700 capitalize">{pos}</span>
                  </label>
                ))}
              </fieldset>
            )}
          </div>
        </div>
      )}

      {/* Trigger button */}
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Open accessibility menu (Ctrl+U)"
        title="Accessibility menu (Ctrl+U)"
        className="w-12 h-12 rounded-full bg-black flex items-center justify-center hover:bg-black/80 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-yellow-400 shadow-lg"
      >
        <svg className="w-6 h-6 text-yellow-400" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <circle cx="12" cy="5" r="2"/>
          <path d="M12 8c-3 0-5 2-5 5h2c0-1.7 1.3-3 3-3s3 1.3 3 3h2c0-3-2-5-5-5z"/>
          <path d="M9 14l-2 6h2l1.5-4 1.5 1.5L13.5 16l1.5 4h2l-2-6H9z"/>
        </svg>
      </button>
    </div>
  );
}
