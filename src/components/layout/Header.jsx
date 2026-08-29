import LanguageSelector from '../language/LanguageSelector';

export default function Header() {
  return (
    <nav className="fixed top-0 w-full bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-md shadow-sm z-50 flex justify-between items-center px-margin-desktop py-4 transition-all duration-300 ease-in-out">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary-container flex items-center justify-center text-secondary">
          <span className="material-symbols-outlined text-lg">route</span>
        </div>
        <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary-fixed-dim">
          LivPath AI
        </span>
      </div>
      <div className="flex items-center gap-4">
        <LanguageSelector />
        <button className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-colors shadow-sm">
          <span className="material-symbols-outlined text-sm">campaign</span>
          <span>Voice Help</span>
        </button>
      </div>
    </nav>
  );
}