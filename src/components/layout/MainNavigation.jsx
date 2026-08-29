import { Link, useLocation } from 'react-router-dom';
import NavShell, { NavBrand, VoiceHelpButton } from './NavShell';
import LanguageSelector from '../language/LanguageSelector';

/**
 * Persistent navigation for the main LivPath AI experience
 * (Jobs / Discover, My Applications, My Profile).
 *
 * Shares its chrome (glass bar, accent hairline, brand, Voice Help) with the
 * onboarding Header through NavShell so the two experiences read as one product.
 */
export default function MainNavigation() {
  const { pathname } = useLocation();

  const isJobsActive =
    pathname.startsWith('/job-matching') || pathname.startsWith('/jobs');
  const isApplicationsActive =
    pathname.startsWith('/applications') || pathname.startsWith('/application/');
  const isProfileActive = pathname.startsWith('/profile');

  const navItem = (to, label, icon, active) => (
    <Link
      to={to}
      className={`flex items-center gap-2 rounded-full px-3 py-2 text-label-md font-label-md transition-colors ${
        active
          ? 'bg-primary-container/10 text-primary-container'
          : 'text-on-surface-variant hover:bg-primary-container/5 hover:text-primary-container'
      }`}
    >
      <span
        className="material-symbols-outlined text-lg"
        style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}
      >
        {icon}
      </span>
      <span className="hidden sm:inline">{label}</span>
    </Link>
  );

  return (
    <NavShell>
      <NavBrand to="/job-matching" />

      <div className="flex items-center gap-1">
        {navItem('/job-matching', 'Jobs / Discover', 'work', isJobsActive)}
        {navItem('/applications', 'My Applications', 'description', isApplicationsActive)}
        {navItem('/profile', 'My Profile', 'person', isProfileActive)}
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <div className="hidden lg:block">
          <LanguageSelector />
        </div>
        <VoiceHelpButton />
      </div>
    </NavShell>
  );
}
