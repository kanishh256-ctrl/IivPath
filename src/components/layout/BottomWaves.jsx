export default function BottomWaves({ variant = "default" }) {
  if (variant === "auth") {
    return (
      <footer className="relative w-full h-[25vh] mt-auto overflow-hidden left-0 z-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad-back" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F766E" stopOpacity="0.05"></stop>
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.15"></stop>
            </linearGradient>
            <linearGradient id="grad-mid" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F766E" stopOpacity="0.2"></stop>
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.4"></stop>
            </linearGradient>
            <linearGradient id="grad-front" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#12355B" stopOpacity="0.85"></stop>
              <stop offset="100%" stopColor="#12355B" stopOpacity="1"></stop>
            </linearGradient>
          </defs>
          {/* Layer 1 (Back): Pale translucent teal */}
          <path d="M0,160L60,170.7C120,181,240,203,360,192C480,181,600,139,720,128C840,117,960,139,1080,165.3C1200,192,1320,224,1380,240L1440,256L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" fill="url(#grad-back)"></path>
          {/* Dotted Path Extension */}
          <path d="M1200,0 Q1100,100 1300,200 T1400,300" fill="none" stroke="#006a63" strokeDasharray="6,12" strokeWidth="2" opacity="0.3"></path>
          {/* Layer 2 (Middle): Stronger Teal */}
          <path d="M0,224L80,213.3C160,203,320,181,480,192C640,203,800,245,960,245.3C1120,245,1280,203,1360,181.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" fill="url(#grad-mid)"></path>
          {/* Texture Nodes */}
          <circle cx="400" cy="220" r="4" fill="#0F766E" opacity="0.4"></circle>
          <circle cx="1100" cy="260" r="6" fill="#F59E0B" opacity="0.3"></circle>
          {/* Layer 3 (Front): Dominant Deep Navy */}
          <path d="M0,288L120,272C240,256,480,224,720,224C960,224,1200,256,1320,272L1440,288L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z" fill="url(#grad-front)"></path>
          <circle cx="800" cy="280" r="5" fill="#F59E0B" opacity="0.5"></circle>
          <circle cx="200" cy="295" r="3" fill="#0F766E" opacity="0.6"></circle>
        </svg>
      </footer>
    );
  }
  if (variant === 'verification') {
    return (
      <footer className="relative w-full h-[25vh] mt-auto overflow-hidden left-0 z-0 pointer-events-none">
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 320" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="grad-back-verif" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F766E" stopOpacity="0.05"></stop>
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.15"></stop>
            </linearGradient>
            <linearGradient id="grad-mid-verif" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F766E" stopOpacity="0.2"></stop>
              <stop offset="100%" stopColor="#0F766E" stopOpacity="0.4"></stop>
            </linearGradient>
            <linearGradient id="grad-front-verif" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#12355B" stopOpacity="0.85"></stop>
              <stop offset="100%" stopColor="#12355B" stopOpacity="1"></stop>
            </linearGradient>
          </defs>
          <path d="M0,160L60,170.7C120,181,240,203,360,192C480,181,600,139,720,128C840,117,960,139,1080,165.3C1200,192,1320,224,1380,240L1440,256L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" fill="url(#grad-back-verif)"></path>
          <path d="M1200,0 Q1100,100 1300,200 T1400,300" fill="none" stroke="#006a63" strokeDasharray="6,12" strokeWidth="2" opacity="0.3"></path>
          <path d="M0,224L80,213.3C160,203,320,181,480,192C640,203,800,245,960,245.3C1120,245,1280,203,1360,181.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" fill="url(#grad-mid-verif)"></path>
          <circle cx="400" cy="220" r="4" fill="#0F766E" opacity="0.4"></circle>
          <circle cx="1100" cy="260" r="6" fill="#F59E0B" opacity="0.3"></circle>
          <path d="M0,288L120,272C240,256,480,224,720,224C960,224,1200,256,1320,272L1440,288L1440,320L1320,320C1200,320,960,320,720,320C480,320,240,320,120,320L0,320Z" fill="url(#grad-front-verif)"></path>
          <circle cx="800" cy="280" r="5" fill="#F59E0B" opacity="0.5"></circle>
          <circle cx="200" cy="295" r="3" fill="#0F766E" opacity="0.6"></circle>
        </svg>
        <div className="absolute bottom-4 left-0 w-full text-center z-10 pointer-events-auto">
          <p className="font-label-sm text-label-sm text-on-primary opacity-80">
            © 2024 LivPath AI. Your path to growth.
          </p>
        </div>
      </footer>
    );
  }
  
  if (variant === 'success') {
    return (
      <footer className="fixed bottom-0 left-0 w-full z-0 pointer-events-none h-48 md:h-64 flex items-end">
        <svg className="w-full h-full object-cover absolute bottom-0" preserveAspectRatio="none" viewBox="0 0 1440 320">
          {/* Pale Blue Wave (Back) */}
          <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#E0F2FE" fillOpacity="0.5"></path>
          {/* Teal Wave (Middle) */}
          <path d="M0,256L60,245.3C120,235,240,213,360,213.3C480,213,600,235,720,224C840,213,960,171,1080,165.3C1200,160,1320,192,1380,208L1440,224L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z" fill="#0F766E" fillOpacity="0.8"></path>
          {/* Navy Wave (Front) */}
          <path d="M0,288L80,282.7C160,277,320,267,480,266.7C640,267,800,277,960,261.3C1120,245,1280,203,1360,181.3L1440,160L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z" fill="#12355B"></path>
        </svg>
      </footer>
    );
  }

  return (
    <div className="relative w-full mt-auto bg-surface-container-lowest">
      {/* Decorative Landscape Waves */}
      <div className="absolute bottom-full left-0 w-full h-48 md:h-64 overflow-hidden pointer-events-none transform translate-y-1">
        <svg className="absolute bottom-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 1440 320">
          {/* Deep Navy Wave (Left to right) */}
          <path d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#12355B" fillOpacity="0.9"></path>
          {/* Teal Wave (Right to left, slightly layered) */}
          <path d="M0,256L48,266.7C96,277,192,299,288,277.3C384,256,480,192,576,170.7C672,149,768,171,864,197.3C960,224,1056,256,1152,250.7C1248,245,1344,203,1392,181.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" fill="#006a63" fillOpacity="0.85"></path>
          {/* Internal pathway details */}
          <path d="M0,250 Q300,300 600,200 T1440,200" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="4 4" strokeWidth="2"></path>
        </svg>
        {/* Overlay dots for texture */}
        <div className="absolute bottom-0 w-full h-1/2 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAiLz4KPGNpcmNsZSBjeD0iNCIgY3k9IjQiIHI9IjEiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xNSIvPgo8L3N2Zz4=')] opacity-50"></div>
      </div>
      
      <footer className="bg-primary dark:bg-primary-container text-on-primary dark:text-on-primary-container font-body-md text-body-md relative w-full overflow-hidden bg-gradient-to-b from-secondary to-primary pt-stack-lg pb-stack-md px-margin-desktop flex flex-col items-center text-center z-20">
        <div className="font-headline-lg text-headline-lg text-secondary-fixed mb-4">LivPath AI</div>
        <p className="mb-8 opacity-90 max-w-lg">© 2024 LivPath AI. Empowering your professional journey through intelligent guidance.</p>
        <div className="flex flex-wrap justify-center gap-6 md:gap-8 font-label-md text-label-md">
          <a className="text-on-primary/80 dark:text-on-primary-container/80 hover:text-on-primary dark:hover:text-on-primary-container transition-opacity cursor-pointer" href="#">Privacy Policy</a>
          <a className="text-on-primary/80 dark:text-on-primary-container/80 hover:text-on-primary dark:hover:text-on-primary-container transition-opacity cursor-pointer" href="#">Terms of Service</a>
          <a className="text-on-primary/80 dark:text-on-primary-container/80 hover:text-on-primary dark:hover:text-on-primary-container transition-opacity cursor-pointer" href="#">Accessibility</a>
          <a className="text-on-primary/80 dark:text-on-primary-container/80 hover:text-on-primary dark:hover:text-on-primary-container transition-opacity cursor-pointer" href="#">Contact Support</a>
        </div>
      </footer>
    </div>
  );
}