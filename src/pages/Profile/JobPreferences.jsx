import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useLanguageContext } from '../../context/LanguageContext';
import { translations } from '../../translations';
import { startListening, processJobPreferencesTranscript } from '../../services/voiceService';
import { saveJobPreferences } from '../../services/profileService';
import BottomWaves from '../../components/layout/BottomWaves';

export default function JobPreferences() {
  const navigate = useNavigate();
  const { setProfileData } = useAuth();
  const { language } = useLanguageContext();
  const t = (key) => translations[language]?.[key] || translations['en']?.[key] || key;
  
  // Voice interaction states: 'idle', 'listening', 'processing', 'confirmation', 'saving', 'success'
  const [voiceState, setVoiceState] = useState('idle');
  const [transcript, setTranscript] = useState('');
  
  // Temporary Form state
  const [tempPrefs, setTempPrefs] = useState({
    skills: [],
    workType: 'Any',
    locationType: 'Anywhere',
    specificLocation: '',
    hasExperience: false,
    experienceDescription: ''
  });

  const SUGGESTED_SKILLS = ['Driving', 'Cooking', 'Cleaning', 'Data Entry', 'Tailoring', 'Customer Service'];

  // Handle the start of voice interaction
  const handleStartSpeaking = () => {
    setVoiceState('listening');
    setTranscript('');
    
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
      const extractedData = await processJobPreferencesTranscript(text);
      setTempPrefs(extractedData);
      setVoiceState('confirmation');
    } catch (error) {
      console.error(error);
      setVoiceState('idle');
    }
  };

  const handleConfirm = async () => {
    setVoiceState('saving');
    try {
      const result = await saveJobPreferences(tempPrefs);
      if (result.success) {
        // Here we could merge with existing profile data
        setProfileData(prev => ({ ...prev, jobPreferences: tempPrefs }));
        setVoiceState('success');
        setTimeout(() => {
          navigate('/profile-setup-complete');
        }, 1500);
      }
    } catch (error) {
      console.error(error);
      setVoiceState('confirmation');
    }
  };

  const handleReject = () => {
    setVoiceState('listening');
    setTranscript('');
    handleStartSpeaking();
  };

  // Manual Updates
  const toggleSkill = (skill) => {
    setTempPrefs(prev => {
      const exists = prev.skills.includes(skill);
      if (exists) {
        return { ...prev, skills: prev.skills.filter(s => s !== skill) };
      }
      return { ...prev, skills: [...prev.skills, skill] };
    });
  };

  const removeSkill = (skill) => {
    setTempPrefs(prev => ({ ...prev, skills: prev.skills.filter(s => s !== skill) }));
  };

  const updateField = (field, value) => {
    setTempPrefs(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex-grow w-full max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pt-stack-lg pb-[30vh] relative z-10">
      
      {/* Progress Indicator */}
      <div className="w-full mb-stack-lg flex items-center justify-center max-w-3xl mx-auto hidden md:flex">
        <div className="flex items-center w-full justify-between relative">
          <div className="absolute left-0 right-0 h-0.5 bg-surface-container-high top-1/2 -translate-y-1/2 -z-10"></div>
          
          <div className="flex flex-col items-center gap-2 bg-[#F4F6F1] px-2 z-10">
            <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Account</span>
          </div>
          
          <div className="flex flex-col items-center gap-2 bg-[#F4F6F1] px-2 z-10">
            <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">Verify</span>
          </div>
          
          <div className="flex flex-col items-center gap-2 bg-[#F4F6F1] px-2 z-10">
            <div className="w-8 h-8 rounded-full bg-secondary text-on-secondary flex items-center justify-center">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
            </div>
            <span className="font-label-sm text-label-sm text-on-surface-variant">About You</span>
          </div>
          
          <div className="flex flex-col items-center gap-2 bg-[#F4F6F1] px-2 z-10">
            <div className="w-8 h-8 rounded-full border-2 border-secondary bg-surface text-secondary flex items-center justify-center animate-pulse-ring">
              <span className="font-label-sm text-label-sm">4</span>
            </div>
            <span className="font-label-sm text-label-sm text-secondary font-bold">Work Preferences</span>
          </div>
          
          <div className="flex flex-col items-center gap-2 bg-[#F4F6F1] px-2 z-10">
            <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center">
              <span className="font-label-sm text-label-sm">5</span>
            </div>
            <span className="font-label-sm text-label-sm text-outline">Continue</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-stack-lg max-w-5xl mx-auto items-stretch">
        
        {/* LEFT / TOP: Voice Guidance Panel */}
        <div className="flex-1 w-full flex flex-col">
          <div className="mb-stack-md text-center md:text-left">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary-container text-on-primary-container mb-4">
              <span className="material-symbols-outlined text-[24px]">work</span>
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-primary mb-2">{t('jobPrefs_title')}</h1>
            <p className="font-body-lg text-on-surface-variant">{t('jobPrefs_subtitle')}</p>
          </div>
          
          <div className="bg-surface rounded-xl p-6 shadow-sm border border-surface-container-high mb-stack-md relative overflow-hidden group flex-grow flex flex-col justify-center min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-r from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
            
            <div className="flex flex-col md:flex-row items-center gap-6 relative z-10">
              <button 
                onClick={voiceState === 'idle' ? handleStartSpeaking : undefined}
                className={`w-20 h-20 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-transform ${voiceState === 'listening' ? 'bg-[#0F766E] text-white border-[#0F766E] animate-pulse-ring scale-110' : voiceState === 'processing' ? 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E]' : voiceState === 'success' ? 'bg-[#0F766E] text-white border-[#0F766E]' : 'bg-[#F0FDFA] border-[#0F766E] text-[#0F766E] hover:scale-105 cursor-pointer'}`}
              >
                {voiceState === 'processing' ? (
                  <span className="material-symbols-outlined text-[32px] animate-spin">sync</span>
                ) : voiceState === 'success' ? (
                  <span className="material-symbols-outlined text-[32px]">check</span>
                ) : (
                  <span className="material-symbols-outlined text-[32px]">mic</span>
                )}
              </button>
              
              <div className="text-center md:text-left flex-1 w-full">
                {voiceState === 'idle' && (
                  <>
                    <h3 className="font-headline-md text-primary mb-1">{t('jobPrefs_startSpeaking')}</h3>
                    <p className="font-body-md text-on-surface-variant">{t('jobPrefs_demoHint')}</p>
                  </>
                )}
                
                {voiceState === 'listening' && (
                  <div className="font-headline-md text-secondary animate-pulse">{t('jobPrefs_listening')}</div>
                )}
                
                {voiceState === 'processing' && (
                  <div className="font-headline-md text-primary animate-pulse">{t('jobPrefs_processing')}</div>
                )}
                
                {(voiceState === 'confirmation' || voiceState === 'saving' || voiceState === 'success') && (
                  <div className="bg-[#F4F6F1] rounded-lg p-4 border border-[#0F766E]/20 mt-4 animate-fade-in w-full text-left">
                    <p className="font-body-md text-on-surface mb-2"><span className="font-bold">{t('jobPrefs_youSaid')}</span> "{transcript}"</p>
                    <p className="font-label-md text-on-surface-variant mb-3">{t('jobPrefs_isCorrect')}</p>
                    <div className="flex gap-3 justify-start">
                      <button 
                        onClick={handleConfirm}
                        disabled={voiceState === 'saving' || voiceState === 'success'}
                        className={`px-4 py-2 rounded-lg font-label-md transition-opacity flex items-center gap-2 ${voiceState === 'success' ? 'bg-secondary text-on-secondary' : 'bg-secondary text-on-secondary hover:opacity-90'}`}
                      >
                        {voiceState === 'saving' ? (
                          <><span className="material-symbols-outlined text-[16px] animate-spin">sync</span> {t('jobPrefs_saving')}</>
                        ) : voiceState === 'success' ? (
                          <><span className="material-symbols-outlined text-[16px]">check</span> {t('jobPrefs_saved')}</>
                        ) : (
                          t('jobPrefs_yesCorrect')
                        )}
                      </button>
                      <button 
                        onClick={handleReject}
                        disabled={voiceState === 'saving' || voiceState === 'success'}
                        className="px-4 py-2 rounded-lg border border-outline text-on-surface font-label-md hover:bg-surface-container-low transition-colors disabled:opacity-50"
                      >
                        {t('jobPrefs_noSayAgain')}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT / BOTTOM: Manual Fallback Forms */}
        <div className="flex-1 w-full space-y-stack-md flex flex-col justify-center">
          
          {/* Skills Section */}
          <section className="bg-surface rounded-xl p-6 shadow-sm border border-surface-container-high transition-colors">
            <h2 className="font-headline-md text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">psychology</span>
              {t('jobPrefs_skills')}
            </h2>
            <div className="flex flex-wrap gap-2 mb-4">
              {tempPrefs.skills.length === 0 && (
                <span className="text-on-surface-variant font-body-md italic opacity-70">{t('jobPrefs_noSkills')}</span>
              )}
              {tempPrefs.skills.map((skill) => (
                <div key={skill} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#F0FDFA] border border-[#0F766E] text-[#0F766E] font-label-md animate-fade-in">
                  {skill}
                  <button onClick={() => removeSkill(skill)} className="hover:text-primary transition-colors flex items-center justify-center">
                    <span className="material-symbols-outlined text-[16px]">close</span>
                  </button>
                </div>
              ))}
            </div>
            
            <p className="font-label-sm text-on-surface-variant mb-2">{t('jobPrefs_suggested')}</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_SKILLS.filter(s => !tempPrefs.skills.includes(s)).map(skill => (
                <button 
                  key={skill}
                  onClick={() => toggleSkill(skill)}
                  className="px-3 py-1.5 rounded-full border border-outline-variant text-on-surface-variant font-label-md hover:border-secondary hover:text-secondary transition-colors"
                >
                  {skill}
                </button>
              ))}
            </div>
          </section>

          {/* Work Type */}
          <section className="bg-surface rounded-xl p-6 shadow-sm border border-surface-container-high">
            <h2 className="font-headline-md text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">schedule</span>
              {t('jobPrefs_workType')}
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {['Full-time', 'Part-time', 'Temporary', 'Any'].map(type => (
                <button 
                  key={type}
                  onClick={() => updateField('workType', type)}
                  className={`py-3 px-2 rounded-lg border font-label-md text-center transition-colors ${tempPrefs.workType === type ? 'border-secondary border-2 bg-[#F0FDFA] text-[#0F766E] font-bold' : 'border-outline-variant text-on-surface-variant hover:border-secondary'}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </section>

          {/* Location */}
          <section className="bg-surface rounded-xl p-6 shadow-sm border border-surface-container-high">
            <h2 className="font-headline-md text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">location_on</span>
              {t('jobPrefs_location')}
            </h2>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-6 mb-4">
              {['Near me', 'Within my district', 'Anywhere'].map(loc => (
                <label key={loc} className="flex items-center gap-2 cursor-pointer group">
                  <input 
                    type="radio" 
                    name="locationType" 
                    checked={tempPrefs.locationType === loc}
                    onChange={() => {
                      updateField('locationType', loc);
                      if (loc !== 'Specific') updateField('specificLocation', '');
                    }}
                    className="text-secondary focus:ring-secondary cursor-pointer" 
                  />
                  <span className="font-body-md text-on-surface group-hover:text-secondary transition-colors">{loc}</span>
                </label>
              ))}
            </div>
            <div className="relative">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant">search</span>
              <input 
                type="text" 
                value={tempPrefs.specificLocation}
                onChange={(e) => {
                  updateField('locationType', 'Specific');
                  updateField('specificLocation', e.target.value);
                }}
                className={`w-full h-12 pl-10 pr-4 rounded-lg border focus:ring-0 font-body-md bg-surface transition-all ${tempPrefs.locationType === 'Specific' || tempPrefs.specificLocation ? 'border-2 border-[#0F766E]' : 'border-[#CBD5E1] focus:border-2 focus:border-[#0F766E]'}`}
                placeholder="Or enter a specific city or area..." 
              />
            </div>
          </section>

          {/* Experience */}
          <section className="bg-surface rounded-xl p-6 shadow-sm border border-surface-container-high">
            <h2 className="font-headline-md text-primary mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary">history</span>
              {t('jobPrefs_experience')}
            </h2>
            <p className="font-body-md text-on-surface mb-3">{t('jobPrefs_haveWorked')}</p>
            <div className="flex gap-4 mb-4">
              <button 
                onClick={() => updateField('hasExperience', true)}
                className={`px-6 py-2 rounded-lg border font-label-md transition-colors ${tempPrefs.hasExperience ? 'border-secondary border-2 bg-[#F0FDFA] text-[#0F766E] font-bold' : 'border-outline-variant text-on-surface-variant hover:border-secondary'}`}
              >
                {t('jobPrefs_yes')}
              </button>
              <button 
                onClick={() => {
                  updateField('hasExperience', false);
                  updateField('experienceDescription', '');
                }}
                className={`px-6 py-2 rounded-lg border font-label-md transition-colors ${!tempPrefs.hasExperience ? 'border-secondary border-2 bg-[#F0FDFA] text-[#0F766E] font-bold' : 'border-outline-variant text-on-surface-variant hover:border-secondary'}`}
              >
                {t('jobPrefs_no')}
              </button>
            </div>
            
            {tempPrefs.hasExperience && (
              <div className="animate-fade-in mt-4 border-t border-surface-container-high pt-4">
                <label className="block font-body-md text-on-surface mb-2">{t('jobPrefs_workDescription')}</label>
                <textarea 
                  value={tempPrefs.experienceDescription}
                  onChange={(e) => updateField('experienceDescription', e.target.value)}
                  className="w-full rounded-lg border border-[#CBD5E1] focus:border-2 focus:border-[#0F766E] focus:ring-0 font-body-md bg-surface p-3 transition-all" 
                  placeholder="Describe your past experience..." 
                  rows="3"
                ></textarea>
              </div>
            )}
          </section>

        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 pointer-events-none z-0">
         <BottomWaves variant="verification" />
      </div>

    </div>
  );
}