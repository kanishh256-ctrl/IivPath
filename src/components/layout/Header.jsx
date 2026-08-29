import NavShell, { NavBrand, VoiceHelpButton } from './NavShell';
import LanguageSelector from '../language/LanguageSelector';

/**
 * Onboarding header — brand + language + Voice Help, no section navigation.
 * Shares its chrome with MainNavigation via NavShell.
 */
export default function Header() {
  return (
    <NavShell>
      <NavBrand />
      <div className="flex items-center gap-3">
        <div className="hidden sm:block">
          <LanguageSelector />
        </div>
        <VoiceHelpButton />
      </div>
    </NavShell>
  );
}
