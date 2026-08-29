import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { verifyOTP, sendOTP } from '../../services/authService';
import Header from '../../components/layout/Header';
import BottomWaves from '../../components/layout/BottomWaves';
import OTPInput from '../../components/auth/OTPInput';

export default function OTPVerification() {
  const navigate = useNavigate();
  const { phoneData } = useAuth();
  
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [resendTimer, setResendTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  // Redirect to phone entry if phoneData is missing
  useEffect(() => {
    if (!phoneData) {
      navigate('/auth/phone', { replace: true });
    }
  }, [phoneData, navigate]);

  // Resend Timer countdown
  useEffect(() => {
    let timer;
    if (resendTimer > 0 && !canResend) {
      timer = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    } else if (resendTimer === 0) {
      setCanResend(true);
    }
    return () => clearInterval(timer);
  }, [resendTimer, canResend]);

  const handleResend = async (e) => {
    e.preventDefault();
    if (!canResend) return;
    
    setCanResend(false);
    setResendTimer(30);
    setError('');
    
    try {
      await sendOTP(phoneData.number);
      // Simulate success, could show a toast here
    } catch (err) {
      console.error('Failed to resend OTP', err);
      setError('Failed to resend OTP. Please try again.');
    }
  };

  const handleVerify = async (e) => {
    if (e) e.preventDefault();
    if (otp.length !== 6 || isLoading) return;

    setIsLoading(true);
    setError('');
    
    try {
      await verifyOTP(phoneData, otp);
      navigate('/auth/user-detection');
    } catch (err) {
      console.error(err);
      setError('Invalid OTP code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  if (!phoneData) return null; // Avoid rendering flash before redirect

  // Format phone number for display
  const displayPhone = `${phoneData.countryCode} ${phoneData.number.replace(/(\d{5})(\d{5})/, '$1 $2')}`;

  return (
    <div className="bg-f4f6f1 text-on-surface font-sans min-h-screen flex flex-col relative overflow-x-hidden">
      {/* Background Atmospheric Orbs & Paths (Visual only, inert) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-dots opacity-50"></div>
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-secondary-container rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-float"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary-fixed rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float-delayed"></div>
        
        {/* SVG Dotted Journey Path */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M -100 200 C 300 100, 600 400, 1000 600 C 1300 750, 1400 900, 1600 1000" fill="none" stroke="#006a63" strokeDasharray="6,12" strokeWidth="2"></path>
          <circle cx="200" cy="165" fill="#f59e0b" r="6"></circle>
          <circle cx="800" cy="400" fill="#006a63" r="8"></circle>
        </svg>
      </div>

      <Header />

      {/* Main Content: Two-Zone Layout */}
      <main className="flex-grow flex flex-col md:flex-row relative z-10 w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-stack-md gap-stack-lg min-h-[60vh] pb-32 mt-20">
        
        {/* Left Panel: Brand & Voice Context (Hidden on small screens for focus) */}
        <div className="hidden md:flex flex-1 flex-col justify-center items-start pl-8 pr-16 relative">
          <h1 className="font-display-lg text-display-lg text-primary mb-stack-md leading-tight">
            Secure access to<br />your journey.
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-stack-lg max-w-md">
            LivPath AI uses advanced verification to keep your livelihood opportunities safe and private.
          </p>
          
          {/* Central Voice Interaction Visual */}
          <div className="relative w-48 h-48 flex items-center justify-center mb-stack-lg">
            <div className="absolute inset-0 rounded-full border border-dashed border-secondary opacity-30 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-4 rounded-full border border-dashed border-tertiary-fixed-dim opacity-40 animate-[spin_15s_linear_infinite_reverse]"></div>
            
            <div className="relative z-10 bg-surface-container-lowest w-24 h-24 rounded-full shadow-interactive flex items-center justify-center animate-pulse-ring">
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
        <div className="flex-1 flex items-center justify-center relative w-full pb-12">
          <div className="bg-surface-container-lowest/90 backdrop-blur-xl w-full max-w-md rounded-2xl shadow-interactive p-8 md:p-12 border border-white/50 flex flex-col items-center">
            
            <div className="w-16 h-16 bg-surface-container-low rounded-full flex items-center justify-center mb-6 text-primary">
              <span className="material-symbols-outlined text-3xl">dialpad</span>
            </div>
            
            <h2 className="font-headline-lg text-headline-lg text-primary text-center mb-2">Verify your number</h2>
            <p className="font-body-md text-body-md text-on-surface-variant text-center mb-2">
              We sent a verification code to
            </p>
            
            <div className="flex items-center justify-center gap-2 mb-stack-md">
              <span className="font-label-md text-label-md font-bold text-primary">{displayPhone}</span>
              <button 
                onClick={() => navigate('/auth/phone')}
                className="font-label-sm text-label-sm text-secondary hover:underline flex items-center focus:outline-none"
              >
                <span className="material-symbols-outlined text-[1rem] mr-1">edit</span> Change
              </button>
            </div>
            
            {/* OTP Input Boxes */}
            <form onSubmit={handleVerify} className="w-full flex flex-col items-center mt-4">
              <OTPInput length={6} onChange={setOtp} onComplete={(val) => { setOtp(val); }} />
              
              {error && (
                <div className="w-full text-center text-error font-label-md text-label-md mb-4 bg-error-container/50 py-2 rounded-lg">
                  {error}
                </div>
              )}
              
              {/* Resend Countdown */}
              <div className="mb-stack-lg text-center">
                <span className="font-body-md text-body-md text-on-surface-variant">Didn't receive code? </span>
                <span className="font-label-md text-label-md text-outline">
                  {canResend ? (
                    <button 
                      onClick={handleResend}
                      className="text-secondary font-bold hover:underline focus:outline-none"
                    >
                      Resend code now
                    </button>
                  ) : (
                    `Resend in 00:${resendTimer < 10 ? `0${resendTimer}` : resendTimer}`
                  )}
                </span>
              </div>
              
              {/* Primary Action Button */}
              <button 
                onClick={handleVerify}
                disabled={otp.length !== 6 || isLoading}
                className={`w-full font-label-md text-label-md py-4 px-6 rounded-lg flex items-center justify-center gap-2 transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-container
                  ${otp.length !== 6 || isLoading ? 'bg-surface-variant text-outline cursor-not-allowed' : 'bg-primary-container hover:bg-primary text-on-primary shadow-soft hover:shadow-interactive active:scale-95 group'}`}
                type="submit"
              >
                {isLoading ? 'Verifying...' : 'Verify & Continue'}
                {!isLoading && <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>}
              </button>
            </form>
            
            {/* Voice Prompt Hint */}
            <div className="mt-8 flex items-center gap-3 bg-[#F0FDFA] p-3 rounded-lg w-full justify-center">
              <span className="material-symbols-outlined text-secondary text-sm">info</span>
              <span className="font-label-sm text-label-sm text-secondary">Say "Read code from SMS" to autofill</span>
            </div>
            
          </div>
        </div>
      </main>
      
      <BottomWaves variant="auth" />
    </div>
  );
}