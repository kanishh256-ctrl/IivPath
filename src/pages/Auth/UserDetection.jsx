import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function UserDetection() {
  const navigate = useNavigate();

  useEffect(() => {
    // Simulate user detection (checking if new or existing)
    // For this prototype, we assume it's a new user and route them to certificate verification
    const timer = setTimeout(() => {
      navigate('/certificate-verification');
    }, 1500);
    
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-f4f6f1 font-body-md text-primary gap-4">
      <div className="w-16 h-16 border-4 border-secondary border-t-transparent rounded-full animate-spin"></div>
      <h2 className="text-2xl font-bold animate-pulse">Checking account status...</h2>
      <p className="text-on-surface-variant">Please wait a moment.</p>
    </div>
  );
}