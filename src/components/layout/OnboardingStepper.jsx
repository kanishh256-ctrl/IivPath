/**
 * OnboardingStepper — the single progress indicator for the guided flow.
 *
 * One canonical set of steps, one visual language, used on every onboarding
 * screen so the header-area progress reads consistently from Verify through
 * Ready. Pass the 1-indexed `currentStep`:
 *
 *   Certificate Verification -> 2
 *   Personal Details         -> 3
 *   Job Preferences          -> 4
 *   Profile Setup Complete   -> 5
 */
const STEPS = ['Account', 'Verify', 'About You', 'Work Prefs', 'Ready'];

export default function OnboardingStepper({ currentStep, className = '' }) {
  return (
    <div className={`w-full max-w-2xl mx-auto ${className}`}>
      {/* Compact context on small screens (labels are hidden there) */}
      <p className="sm:hidden text-center font-label-sm text-label-sm text-on-surface-variant mb-1">
        Step {currentStep} of {STEPS.length}
      </p>
      <p className="sm:hidden text-center font-label-md text-label-md text-primary-container font-bold mb-4">
        {STEPS[currentStep - 1]}
      </p>

      <ol className="flex items-center pb-0 sm:pb-7">
        {STEPS.map((label, i) => {
          const step = i + 1;
          const done = step < currentStep;
          const current = step === currentStep;
          const last = i === STEPS.length - 1;

          return (
            <li key={label} className={last ? 'flex items-center' : 'flex flex-1 items-center'}>
              <div className="relative flex shrink-0 flex-col items-center">
                <span
                  className={[
                    'flex h-8 w-8 items-center justify-center rounded-full text-label-sm font-label-sm transition-colors',
                    done && 'bg-secondary text-on-secondary shadow-sm',
                    current &&
                      'bg-primary-container text-on-primary ring-4 ring-primary-container/15 shadow-sm',
                    !done && !current && 'bg-surface border border-outline-variant text-outline',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {done ? (
                    <span className="material-symbols-outlined text-[18px]">check</span>
                  ) : (
                    step
                  )}
                </span>
                <span
                  className={[
                    'absolute top-full mt-2 hidden whitespace-nowrap font-label-sm text-label-sm sm:block',
                    done && 'text-secondary',
                    current && 'text-primary-container font-bold',
                    !done && !current && 'text-outline',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  {label}
                </span>
              </div>

              {!last && (
                <span
                  className={`mx-2 h-0.5 flex-1 rounded-full ${
                    done ? 'bg-secondary' : 'bg-outline-variant/40'
                  }`}
                />
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
