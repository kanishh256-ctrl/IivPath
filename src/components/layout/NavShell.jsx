import { Link } from 'react-router-dom';

/**
 * Shared chrome for the top navigation bar.
 *
 * Both the onboarding Header and the main-experience MainNavigation render
 * inside this shell so the two experiences share one premium, glassy identity:
 * a translucent blurred bar, a soft depth shadow (no hard grey edge) and a
 * faint teal accent hairline along the bottom.
 */
export default function NavShell({ children }) {
  return (
    <nav className="fixed top-0 inset-x-0 z-50">
      {/* Glass background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/85 to-white/60 backdrop-blur-xl border-b border-primary-container/10 shadow-[0_10px_30px_-18px_rgba(18,53,91,0.35)]" />
      {/* Teal accent hairline */}
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-secondary/45 to-transparent" />

      <div className="relative mx-auto flex h-16 max-w-container-max items-center justify-between gap-3 px-margin-mobile md:px-margin-desktop">
        {children}
      </div>
    </nav>
  );
}

/**
 * The LivPath AI wordmark + journey mark. Renders as a plain element by
 * default, or as a router Link when `to` is provided.
 */
export function NavBrand({ to }) {
  const inner = (
    <>
      <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary-container to-secondary text-white shadow-lg shadow-primary-container/25">
        <span className="material-symbols-outlined text-[20px]">route</span>
      </span>
      <span className="hidden text-headline-md font-headline-md font-extrabold tracking-tight text-primary-container sm:inline">
        LivPath AI
      </span>
    </>
  );

  const className = 'flex shrink-0 items-center gap-2.5';
  return to ? (
    <Link to={to} className={className}>
      {inner}
    </Link>
  ) : (
    <div className={className}>{inner}</div>
  );
}

/** Premium pill button used for the "Voice Help" affordance. */
export function VoiceHelpButton() {
  return (
    <button className="flex items-center gap-2 rounded-full bg-primary-container px-4 py-2.5 text-label-md font-label-md text-white shadow-md shadow-primary-container/25 transition-all hover:-translate-y-px hover:bg-primary-container/90 hover:shadow-lg md:px-5">
      <span className="material-symbols-outlined text-[18px]">campaign</span>
      <span className="hidden sm:inline">Voice Help</span>
    </button>
  );
}
