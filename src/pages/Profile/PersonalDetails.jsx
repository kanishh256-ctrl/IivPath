import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { startListening, processTranscript } from '../../services/voiceService';
import { savePersonalDetails } from '../../services/profileService';
import BottomWaves from '../../components/layout/BottomWaves';

export default function PersonalDetails() {
  const navigate = useNavigate();
  const { setProfileData } = useAuth();
  
  // Voice interaction states: 'idle', 'listening', 'processing', 'confirmation', 'saving', 'success'
  const [voiceState, setVoiceState] = useState('idle');
  const [transcript, setTranscript] = useState('');
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    dob: '',
    gender: '',
    location: '',
    education: ''
  });

  // Handle the start of voice interaction
  const handleStartSpeaking = () => {
    setVoiceState('listening');
    setTranscript('');
    
    // Use the voice service to simulate listening
    startListening(
      (text) => {
        setTranscript(text);
        handleTranscriptReceived(text);
      },
      (err) => {
        console.error(err);
        setVoiceState('idle');
      },
      () => {
        // on end
      }
    );
  };

  const handleTranscriptReceived = async (text) => {
    setVoiceState('processing');
    try {
      const extractedData = await processTranscript(text);
      setFormData(prev => ({ ...prev, ...extractedData }));
      setVoiceState('confirmation');
    } catch (error) {
      console.error(error);
      setVoiceState('idle'); // fallback on error
    }
  };

  const handleConfirm = async () => {
    setVoiceState('saving');
    try {
      const result = await savePersonalDetails(formData);
      if (result.success) {
        setProfileData(formData);
        setVoiceState('success');
        setTimeout(() => {
          navigate('/job-preferences');
        }, 1500);
      }
    } catch (error) {
      console.error(error);
      setVoiceState('confirmation');
    }
  };

  const handleReject = () => {
    // Reset and try again
    setVoiceState('listening');
    setTranscript('');
    handleStartSpeaking();
  };

  const handleInputChange = (e) => {
    const { id, name, value } = e.target;
    const fieldName = id || name;
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-start w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-md pb-stack-lg z-10 relative">
      
      {/* Stepper */}
      <div className="w-full max-w-2xl mb-stack-lg flex items-center justify-center">
        <div className="flex items-center w-full justify-between relative">
          <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-outline-variant -z-10 translate-y-[-50%] border-t-2 border-dashed border-outline-variant"></div>
          
          {/* Step 1: Account */}
          <div className="flex flex-col items-center gap-2 bg-background px-2">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-sm">
              <span className="material-symbols-outlined text-[1.125rem]">check</span>
            </div>
            <span className="font-label-sm text-label-sm text-secondary">Account</span>
          </div>
          
          {/* Step 2: Verify */}
          <div className="flex flex-col items-center gap-2 bg-background px-2">
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-on-secondary shadow-sm">
              <span className="material-symbols-outlined text-[1.125rem]">check</span>
            </div>
            <span className="font-label-sm text-label-sm text-secondary">Verify</span>
          </div>
          
          {/* Step 3: About You (Active) */}
          <div className="flex flex-col items-center gap-2 bg-background px-2">
            <div className="w-8 h-8 rounded-full bg-secondary-container flex items-center justify-center border-2 border-secondary text-on-secondary-container shadow-sm">
              <span className="font-label-md text-label-md">3</span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface font-bold">About You</span>
          </div>
          
          {/* Step 4: Continue */}
          <div className="flex flex-col items-center gap-2 bg-background px-2">
            <div className="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center border-2 border-outline-variant text-outline">
              <span className="font-label-md text-label-md">4</span>
            </div>
            <span className="font-label-sm text-label-sm text-outline">Continue</span>
          </div>
        </div>
      </div>

      {/* Section Header */}
      <div className="w-full text-center mb-stack-md flex flex-col items-center">
        <div className="w-12 h-12 bg-primary-container text-on-primary rounded-full flex items-center justify-center mb-4 shadow-sm">
          <span className="material-symbols-outlined text-[1.5rem]">person</span>
        </div>
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-2">
          Tell us a little about yourself
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant">
          You can speak your answers or enter them manually.
        </p>
      </div>

      {/* Split Layout Container */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-gutter lg:gap-stack-lg items-stretch">
        
        {/* LEFT: Voice Guidance Panel */}
        <div className="glass-panel rounded-xl p-stack-md flex flex-col items-center justify-center min-h-[400px] relative overflow-hidden">
          {/* Decorative concentric circles */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
            <div className="w-[200px] h-[200px] rounded-full border border-primary"></div>
            <div className="w-[280px] h-[280px] rounded-full border border-secondary absolute"></div>
          </div>
          
          {/* Mic visualization area */}
          <div className="relative z-10 flex flex-col items-center mb-stack-md mt-auto">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-on-primary shadow-lg mb-6 transition-colors duration-300 ${voiceState === 'listening' ? 'bg-secondary animate-pulse-ring' : 'bg-primary-container'}`}>
              {voiceState === 'processing' ? (
                <span className="material-symbols-outlined text-[2.5rem] animate-spin">sync</span>
              ) : voiceState === 'success' ? (
                <span className="material-symbols-outlined text-[2.5rem]">check_circle</span>
              ) : (
                <span className="material-symbols-outlined text-[2.5rem]" style={{ fontVariationSettings: "'FILL' 1" }}>mic</span>
              )}
            </div>
            
            {voiceState === 'idle' && (
              <button 
                onClick={handleStartSpeaking}
                className="bg-primary-container text-on-primary px-6 py-3 rounded-lg font-label-md text-label-md hover:bg-on-primary-fixed-variant transition-colors shadow-sm flex items-center gap-2"
              >
                🎙 Start Speaking
              </button>
            )}
            
            {voiceState === 'listening' && (
              <div className="font-label-md text-label-md text-secondary animate-pulse">
                I am listening...
              </div>
            )}
            
            {voiceState === 'processing' && (
              <div className="font-label-md text-label-md text-on-surface-variant">
                Processing your details...
              </div>
            )}
          </div>
          
          {/* Interaction Display */}
          {(voiceState === 'confirmation' || voiceState === 'saving' || voiceState === 'success') && (
            <div className="w-full bg-surface-container-low rounded-lg p-4 border border-outline-variant/30 mt-auto relative z-10 animate-fade-in">
              <div className="mb-3">
                <span className="font-label-sm text-label-sm text-secondary uppercase tracking-wider">Understood</span>
                <p className="font-body-md text-body-md text-on-surface font-medium">Please verify your details</p>
              </div>
              <div className="bg-secondary-container/20 rounded p-3 mb-4 border-l-4 border-secondary">
                <span className="font-label-sm text-label-sm text-on-surface-variant">You said:</span>
                <p className="font-body-lg text-body-lg text-primary font-medium italic">"{transcript}"</p>
              </div>
              
              <div className="flex flex-col gap-3">
                <p className="font-label-md text-label-md text-center text-on-surface-variant">Is this correct?</p>
                <div className="flex gap-2 justify-center">
                  <button 
                    onClick={handleConfirm}
                    disabled={voiceState === 'saving' || voiceState === 'success'}
                    className={`flex-1 py-2 rounded-md font-label-md text-label-md flex items-center justify-center gap-1 transition-colors ${voiceState === 'success' ? 'bg-secondary text-on-secondary' : 'bg-secondary text-on-secondary hover:bg-on-secondary-container'}`}
                  >
                    {voiceState === 'saving' ? (
                      <><span className="material-symbols-outlined text-[1.125rem] animate-spin">sync</span> Saving...</>
                    ) : voiceState === 'success' ? (
                      <><span className="material-symbols-outlined text-[1.125rem]">check_circle</span> Saved</>
                    ) : (
                      <><span className="material-symbols-outlined text-[1.125rem]">check</span> Yes, correct</>
                    )}
                  </button>
                  <button 
                    onClick={handleReject}
                    disabled={voiceState === 'saving' || voiceState === 'success'}
                    className="flex-1 border border-primary-container text-primary-container py-2 rounded-md font-label-md text-label-md flex items-center justify-center gap-1 hover:bg-surface-variant transition-colors disabled:opacity-50"
                  >
                    🎙 No, say again
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
        
        {/* RIGHT: Personal Details Form */}
        <div className="glass-panel rounded-xl p-stack-md flex flex-col justify-center">
          <form className="space-y-4">
            {/* Field 1: Full Name */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="fullName">Full Name</label>
              <div className="relative">
                <input 
                  type="text" 
                  id="fullName" 
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Enter your full name" 
                  className={`w-full h-[48px] rounded-lg border-2 bg-surface-container-lowest px-4 focus:outline-none focus:ring-0 text-on-surface font-body-md transition-colors ${formData.fullName ? 'border-secondary shadow-[0_0_10px_rgba(15,118,110,0.1)]' : 'border-outline-variant focus:border-secondary'}`}
                />
                {formData.fullName && (
                  <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-secondary">check_circle</span>
                )}
              </div>
            </div>
            
            {/* Field 2 & 3: Age & DOB */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="age">Age</label>
                <input 
                  type="number" 
                  id="age" 
                  value={formData.age}
                  onChange={handleInputChange}
                  placeholder="e.g. 25" 
                  className={`w-full h-[48px] rounded-lg border bg-surface-container-lowest px-4 focus:outline-none focus:ring-0 text-on-surface font-body-md transition-colors ${formData.age ? 'border-secondary' : 'border-outline-variant focus:border-secondary'}`}
                />
              </div>
              <div>
                <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="dob">Date of Birth</label>
                <div className="relative">
                  <input 
                    type="date" 
                    id="dob" 
                    value={formData.dob}
                    onChange={handleInputChange}
                    className={`w-full h-[48px] rounded-lg border bg-surface-container-lowest px-4 pl-10 focus:outline-none focus:ring-0 text-on-surface font-body-md transition-colors ${formData.dob ? 'border-secondary' : 'border-outline-variant focus:border-secondary'}`}
                  />
                  <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">calendar_today</span>
                </div>
              </div>
            </div>
            
            {/* Field 4: Gender */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-2">Gender</label>
              <div className="flex flex-wrap gap-2">
                <label className="cursor-pointer">
                  <input type="radio" name="gender" value="female" checked={formData.gender === 'female'} onChange={handleInputChange} className="peer sr-only" />
                  <div className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-body-md peer-checked:bg-secondary-container peer-checked:border-secondary peer-checked:text-on-secondary-container transition-colors">Female</div>
                </label>
                <label className="cursor-pointer">
                  <input type="radio" name="gender" value="male" checked={formData.gender === 'male'} onChange={handleInputChange} className="peer sr-only" />
                  <div className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-body-md peer-checked:bg-secondary-container peer-checked:border-secondary peer-checked:text-on-secondary-container transition-colors">Male</div>
                </label>
                <label className="cursor-pointer">
                  <input type="radio" name="gender" value="other" checked={formData.gender === 'other'} onChange={handleInputChange} className="peer sr-only" />
                  <div className="px-4 py-2 rounded-full border border-outline-variant text-on-surface-variant font-body-md peer-checked:bg-secondary-container peer-checked:border-secondary peer-checked:text-on-secondary-container transition-colors">Prefer not to say</div>
                </label>
              </div>
            </div>
            
            {/* Field 5: Location */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="location">Location</label>
              <div className="relative">
                <input 
                  type="text" 
                  id="location" 
                  value={formData.location}
                  onChange={handleInputChange}
                  placeholder="Speak or type district/area" 
                  className={`w-full h-[48px] rounded-lg border bg-surface-container-lowest px-4 pl-10 focus:outline-none focus:ring-0 text-on-surface font-body-md transition-colors ${formData.location ? 'border-secondary' : 'border-outline-variant focus:border-secondary'}`}
                />
                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">location_on</span>
              </div>
            </div>
            
            {/* Field 6: Education Level */}
            <div>
              <label className="block font-label-md text-label-md text-on-surface mb-1" htmlFor="education">Highest Education Level</label>
              <select 
                id="education" 
                value={formData.education}
                onChange={handleInputChange}
                className={`w-full h-[48px] rounded-lg border bg-surface-container-lowest px-4 focus:outline-none focus:ring-0 text-on-surface font-body-md appearance-none transition-colors ${formData.education ? 'border-secondary' : 'border-outline-variant focus:border-secondary'}`}
              >
                <option value="" disabled>Select level</option>
                <option value="school">School (up to 10th/12th)</option>
                <option value="diploma">Diploma / ITI</option>
                <option value="ug">Undergraduate</option>
                <option value="pg">Postgraduate or above</option>
              </select>
            </div>
          </form>
        </div>
      </div>
      
      {/* BottomWaves Variant (Verification) matches the required landscape footprint */}
      <div className="fixed bottom-0 left-0 right-0 z-0 pointer-events-none">
        <BottomWaves variant="verification" />
      </div>
    </div>
  );
}