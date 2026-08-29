import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { sendOTP } from '../../services/authService';
import Header from '../../components/layout/Header';
import BottomWaves from '../../components/layout/BottomWaves';

export default function PhoneEntry() {
  const navigate = useNavigate();
  const { setPhoneData } = useAuth();
  
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const isValid = phoneNumber.length === 10 && /^\d+$/.test(phoneNumber);

  const handleContinue = async (e) => {
    e.preventDefault();
    if (!isValid || isLoading) return;

    setIsLoading(true);
    try {
      // Use mock service
      await sendOTP(phoneNumber);
      setPhoneData({ countryCode: '+91', number: phoneNumber });
      navigate('/auth/otp');
    } catch (error) {
      console.error('Failed to send OTP:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-f4f6f1 text-on-surface font-sans min-h-screen flex flex-col relative overflow-x-hidden font-body-md">
      {/* Background Atmospheric Orbs & Paths (Visual only, inert) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-dots opacity-50"></div>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-secondary-container rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed"></div>
        
        {/* SVG Dotted Journey Path */}
        <svg className="absolute inset-0 w-full h-full opacity-20" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <path d="M-100 200 Q 300 100 600 400 T 1200 300" fill="none" stroke="#006a63" strokeDasharray="6,12" strokeWidth="2"></path>
          <circle cx="200" cy="165" fill="#f59e0b" r="6"></circle>
          <circle cx="800" cy="400" fill="#006a63" r="8"></circle>
        </svg>
      </div>

      <Header />

      {/* Main Content: Two-Zone Layout */}
      <main className="flex-grow flex flex-col md:flex-row relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md gap-stack-lg min-h-[70vh] pb-24 mt-20">
        
        {/* Left Panel: Brand & Voice Context (Hidden on small screens for focus) */}
        <div className="hidden md:flex flex-1 flex-col justify-center items-start pl-8 pr-16 relative">
          <div className="absolute inset-y-0 left-0 w-full bg-surface-container-lowest/30 backdrop-blur-md rounded-3xl border border-white/20 -z-10"></div>
          <h1 className="font-display-lg text-display-lg text-primary mb-stack-md leading-tight">
            Welcome to<br />your journey.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-md">
            LivPath AI uses advanced verification to keep your livelihood opportunities safe and private.
          </p>
          
          {/* Central Voice Interaction Visual */}
          <div className="relative w-48 h-48 flex items-center justify-center mb-stack-lg">
            <div className="absolute inset-0 rounded-full border border-dashed border-secondary opacity-30 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-dashed border-tertiary-fixed-dim opacity-40 animate-[spin_15s_linear_infinite_reverse]"></div>
            
            <div className="relative z-10 bg-surface-container-lowest w-24 h-24 rounded-full shadow-interactive flex items-center justify-center animate-pulse-ring cursor-pointer hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-4xl text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
            </div>
          </div>
          
          {/* Feature Callouts */}
          <div className="flex flex-col gap-stack-sm w-full max-w-xs">
            <div className="flex items-center gap-4 bg-surface-container-lowest/60 backdrop-blur-sm p-4 rounded-xl border border-white/50">
              <div className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container">
                <span className="material-symbols-outlined">graphic_eq</span>
              </div>
              <span className="font-label-md text-label-md text-primary">Voice Guided Setup</span>
            </div>
            <div className="flex items-center gap-4 bg-surface-container-lowest/60 backdrop-blur-sm p-4 rounded-xl border border-white/50">
              <div className="w-10 h-10 rounded-full bg-tertiary-fixed flex items-center justify-center text-on-tertiary-fixed">
                <span className="material-symbols-outlined">lock</span>
              </div>
              <span className="font-label-md text-label-md text-primary">Secure &amp; Private</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Auth Form (Elevated Card) */}
        <div className="flex-1 flex items-center justify-center relative w-full">
          <div className="bg-surface-container-lowest/90 backdrop-blur-xl w-full max-w-md rounded-2xl shadow-interactive p-8 md:p-12 border border-white/50 flex flex-col items-center">
            
            <div className="w-full flex items-center justify-between mb-6">
              <button 
                onClick={() => navigate(-1)}
                aria-label="Go back" 
                className="p-2 -ml-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-secondary"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <div className="w-12 h-12 bg-surface-container-low rounded-full flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-2xl">account_circle</span>
              </div>
            </div>
            
            <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-2 w-full">Login or Sign Up</h2>
            <p className="font-body-md text-body-md text-on-surface-variant text-center mb-stack-md">
              Enter your mobile number to get started.
            </p>
            
            <form onSubmit={handleContinue} className="flex flex-col gap-stack-md w-full">
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-label-md text-on-surface-variant sr-only" htmlFor="mobile-number">Mobile Number</label>
                <div className="flex relative rounded-lg shadow-sm">
                  <span className="inline-flex items-center px-4 rounded-l-lg border border-r-0 border-outline-variant bg-surface-container-low text-on-surface-variant font-body-md text-body-md border-r-outline-variant">
                    +91
                  </span>
                  <div className="relative flex-grow">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="material-symbols-outlined text-outline">phone_iphone</span>
                    </div>
                    <input 
                      className="focus:ring-secondary focus:border-secondary block w-full pl-10 sm:text-sm border-outline-variant border rounded-none rounded-r-lg bg-surface h-14 font-body-lg text-body-lg text-on-surface outline-none" 
                      id="mobile-number" 
                      name="mobile-number" 
                      placeholder="Mobile Number" 
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                    />
                  </div>
                </div>
              </div>
              
              {/* Primary Button */}
              <button 
                type="submit"
                disabled={!isValid || isLoading}
                className={`w-full h-14 font-label-md text-label-md rounded-lg flex items-center justify-center gap-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-container
                  ${!isValid || isLoading ? 'bg-surface-variant text-outline cursor-not-allowed' : 'bg-primary-container hover:bg-primary text-on-primary hover:-translate-y-1 hover:shadow-interactive'}`}
              >
                {isLoading ? 'Sending OTP...' : 'Continue'}
                {!isLoading && <span className="material-symbols-outlined text-sm">arrow_forward</span>}
              </button>
              
              {/* Alternative Action */}
              <button className="w-full py-2 text-center text-primary-container font-label-md text-label-md hover:text-primary transition-colors flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-secondary rounded-lg" type="button">
                <span className="material-symbols-outlined text-sm">mail</span>
                Use email instead
              </button>
              
              <p className="text-center text-label-sm text-on-surface-variant opacity-60 mt-2">
                New to LivPath AI? Sign up by entering your number above.
              </p>
            </form>
            
            <div className="flex flex-col gap-stack-sm w-full mt-6 pt-6 border-t border-surface-variant">
              <button className="flex items-center justify-center gap-2 text-secondary font-label-md text-label-md hover:underline focus:outline-none focus:ring-2 focus:ring-secondary rounded-lg p-2 w-full">
                <span className="material-symbols-outlined text-lg">volume_up</span>
                Need help? Listen to instructions
              </button>
              <div className="flex items-center justify-center gap-2 text-outline font-label-sm text-label-sm">
                <span className="material-symbols-outlined text-sm">security</span>
                Your information is kept secure.
              </div>
            </div>
            
          </div>
        </div>
      </main>
      
      <BottomWaves variant="auth" />
    </div>
  );
}