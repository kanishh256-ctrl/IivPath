import os

base_dir = "a:/sih/src"

directories = [
    "assets/images",
    "assets/icons",
    "assets/fonts",
    "components/common",
    "components/layout",
    "components/voice",
    "components/profile",
    "components/jobs",
    "components/applications",
    "components/language",
    "pages/Home",
    "pages/Auth",
    "pages/Certificate",
    "pages/Profile",
    "pages/Jobs",
    "pages/Applications",
    "services",
    "context",
    "data",
    "translations",
    "hooks",
    "config",
    "utils",
    "routes"
]

for d in directories:
    os.makedirs(os.path.join(base_dir, d), exist_ok=True)

def create_file(path, content=""):
    with open(os.path.join(base_dir, path), "w", encoding="utf-8") as f:
        f.write(content)

files = {
    "assets/images/.gitkeep": "",
    "assets/icons/.gitkeep": "",
    "assets/fonts/.gitkeep": "",

    "components/common/PrimaryButton.jsx": "export default function PrimaryButton({ children, ...props }) {\n  return <button className=\"bg-[#0F766E] text-white px-4 py-2 rounded-md\" {...props}>{children}</button>;\n}",
    "components/common/SecondaryButton.jsx": "export default function SecondaryButton({ children, ...props }) {\n  return <button className=\"bg-[#F59E0B] text-white px-4 py-2 rounded-md\" {...props}>{children}</button>;\n}",
    "components/common/LoadingState.jsx": "export default function LoadingState() {\n  return <div>Loading...</div>;\n}",
    "components/common/ErrorState.jsx": "export default function ErrorState({ message }) {\n  return <div className=\"text-red-500\">Error: {message}</div>;\n}",
    "components/common/EmptyState.jsx": "export default function EmptyState({ message }) {\n  return <div>{message || 'No items found'}</div>;\n}",
    "components/common/index.js": "export { default as PrimaryButton } from './PrimaryButton';\nexport { default as SecondaryButton } from './SecondaryButton';\nexport { default as LoadingState } from './LoadingState';\nexport { default as ErrorState } from './ErrorState';\nexport { default as EmptyState } from './EmptyState';",

    "components/layout/Header.jsx": "export default function Header() {\n  return <header className=\"p-4 bg-[#12355B] text-white\">LivPath AI</header>;\n}",
    "components/layout/PageLayout.jsx": "import Header from './Header';\nimport BackgroundDecor from './BackgroundDecor';\nimport BottomWaves from './BottomWaves';\n\nexport default function PageLayout({ children }) {\n  return (\n    <div className=\"min-h-screen bg-[#F4F6F1] text-[#1F2937] relative flex flex-col\">\n      <BackgroundDecor />\n      <Header />\n      <main className=\"flex-grow p-4 relative z-10\">\n        {children}\n      </main>\n      <BottomWaves />\n    </div>\n  );\n}",
    "components/layout/BackgroundDecor.jsx": "export default function BackgroundDecor() {\n  return <div className=\"absolute inset-0 z-0 pointer-events-none opacity-20\">{/* Decor */}</div>;\n}",
    "components/layout/DottedPathways.jsx": "export default function DottedPathways() {\n  return <div className=\"dotted-pathways\"></div>;\n}",
    "components/layout/BottomWaves.jsx": "export default function BottomWaves() {\n  return <div className=\"bottom-waves h-16 bg-[#0F766E]\"></div>;\n}",
    "components/layout/index.js": "export { default as Header } from './Header';\nexport { default as PageLayout } from './PageLayout';\nexport { default as BackgroundDecor } from './BackgroundDecor';\nexport { default as DottedPathways } from './DottedPathways';\nexport { default as BottomWaves } from './BottomWaves';",

    "components/voice/VoiceInput.jsx": "export default function VoiceInput() {\n  return <div>Voice Input Placeholder</div>;\n}",
    "components/voice/VoiceState.jsx": "export default function VoiceState() {\n  return <div>Idle</div>;\n}",
    "components/voice/TranscriptDisplay.jsx": "export default function TranscriptDisplay() {\n  return <div>Transcript</div>;\n}",
    "components/voice/ConfirmationCard.jsx": "export default function ConfirmationCard() {\n  return <div>Confirmation</div>;\n}",
    "components/voice/index.js": "export { default as VoiceInput } from './VoiceInput';\nexport { default as VoiceState } from './VoiceState';\nexport { default as TranscriptDisplay } from './TranscriptDisplay';\nexport { default as ConfirmationCard } from './ConfirmationCard';",

    "components/profile/PersonalDetailsCard.jsx": "export default function PersonalDetailsCard() {\n  return <div>Personal Details</div>;\n}",
    "components/profile/SkillsSelector.jsx": "export default function SkillsSelector() {\n  return <div>Skills Selector</div>;\n}",
    "components/profile/PreferenceSummary.jsx": "export default function PreferenceSummary() {\n  return <div>Preference Summary</div>;\n}",
    "components/profile/index.js": "export { default as PersonalDetailsCard } from './PersonalDetailsCard';\nexport { default as SkillsSelector } from './SkillsSelector';\nexport { default as PreferenceSummary } from './PreferenceSummary';",

    "components/jobs/JobCard.jsx": "export default function JobCard({ job }) {\n  return <div>Job Card</div>;\n}",
    "components/jobs/JobList.jsx": "export default function JobList() {\n  return <div>Job List</div>;\n}",
    "components/jobs/JobDetailsCard.jsx": "export default function JobDetailsCard() {\n  return <div>Job Details Card</div>;\n}",
    "components/jobs/JobMatchLoader.jsx": "export default function JobMatchLoader() {\n  return <div>Matching...</div>;\n}",
    "components/jobs/index.js": "export { default as JobCard } from './JobCard';\nexport { default as JobList } from './JobList';\nexport { default as JobDetailsCard } from './JobDetailsCard';\nexport { default as JobMatchLoader } from './JobMatchLoader';",

    "components/applications/ApplicationCard.jsx": "export default function ApplicationCard() {\n  return <div>Application Card</div>;\n}",
    "components/applications/ApplicationStatusBadge.jsx": "export default function ApplicationStatusBadge() {\n  return <div>Status</div>;\n}",
    "components/applications/ApplicationReview.jsx": "export default function ApplicationReview() {\n  return <div>Application Review</div>;\n}",
    "components/applications/index.js": "export { default as ApplicationCard } from './ApplicationCard';\nexport { default as ApplicationStatusBadge } from './ApplicationStatusBadge';\nexport { default as ApplicationReview } from './ApplicationReview';",

    "components/language/LanguageSelector.jsx": "export default function LanguageSelector() {\n  return <div>Language Selector</div>;\n}",
    "components/language/index.js": "export { default as LanguageSelector } from './LanguageSelector';",

    "pages/Home/Home.jsx": "export default function Home() {\n  return <div>Home Page Placeholder</div>;\n}",
    
    "pages/Auth/PhoneEntry.jsx": "export default function PhoneEntry() {\n  return <div>Phone Entry Placeholder</div>;\n}",
    "pages/Auth/OTPVerification.jsx": "export default function OTPVerification() {\n  return <div>OTP Verification Placeholder</div>;\n}",
    "pages/Auth/UserDetection.jsx": "export default function UserDetection() {\n  return <div>User Detection Placeholder</div>;\n}",

    "pages/Certificate/CertificateVerification.jsx": "export default function CertificateVerification() {\n  return <div>Certificate Verification Placeholder</div>;\n}",

    "pages/Profile/PersonalDetails.jsx": "export default function PersonalDetails() {\n  return <div>Personal Details Placeholder</div>;\n}",
    "pages/Profile/JobPreferences.jsx": "export default function JobPreferences() {\n  return <div>Job Preferences Placeholder</div>;\n}",
    "pages/Profile/ProfileManagement.jsx": "export default function ProfileManagement() {\n  return <div>Profile Management Placeholder</div>;\n}",

    "pages/Jobs/JobMatching.jsx": "export default function JobMatching() {\n  return <div>Job Matching Placeholder</div>;\n}",
    "pages/Jobs/JobListings.jsx": "export default function JobListings() {\n  return <div>Job Listings Placeholder</div>;\n}",
    "pages/Jobs/JobDetails.jsx": "export default function JobDetails() {\n  return <div>Job Details Placeholder</div>;\n}",

    "pages/Applications/ReviewApplication.jsx": "export default function ReviewApplication() {\n  return <div>Review Application Placeholder</div>;\n}",
    "pages/Applications/ApplicationSuccess.jsx": "export default function ApplicationSuccess() {\n  return <div>Application Success Placeholder</div>;\n}",
    "pages/Applications/MyApplications.jsx": "export default function MyApplications() {\n  return <div>My Applications Placeholder</div>;\n}",
    "pages/Applications/ApplicationStatus.jsx": "export default function ApplicationStatus() {\n  return <div>Application Status Placeholder</div>;\n}",

    "services/api.js": "import axios from 'axios';\nimport { routes } from '../config/routes';\n\nconst api = axios.create({\n  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',\n});\n\nexport default api;",
    "services/authService.js": "export const sendOTP = async (phoneNumber) => {\n  return { success: true };\n};\nexport const verifyOTP = async (phoneNumber, otp) => {\n  return { success: true, token: 'mock-token' };\n};\nexport const checkUser = async (phoneNumber) => {\n  return { isExistingUser: false };\n};",
    "services/profileService.js": "export const getProfile = async () => ({});\nexport const savePersonalDetails = async (data) => ({ success: true });\nexport const saveJobPreferences = async (data) => ({ success: true });\nexport const updateProfile = async (data) => ({ success: true });",
    "services/certificateService.js": "export const verifyCertificate = async (data) => ({ isValid: true });",
    "services/jobService.js": "import { mockJobs } from '../data/mockJobs';\nexport const getMatchedJobs = async (profileId) => mockJobs;\nexport const getJobs = async () => mockJobs;\nexport const getJobById = async (jobId) => mockJobs.find(j => j.id === jobId);",
    "services/applicationService.js": "import { mockApplications } from '../data/mockApplications';\nexport const submitApplication = async (jobId, profileId) => ({ success: true });\nexport const getApplications = async () => mockApplications;\nexport const getApplicationStatus = async (applicationId) => mockApplications.find(a => a.id === applicationId);",
    "services/voiceService.js": "export const startListening = () => {};\nexport const stopListening = () => {};\nexport const processTranscript = async (transcript) => ({ result: transcript });",

    "context/AuthContext.jsx": "import { createContext, useState, useContext } from 'react';\n\nconst AuthContext = createContext();\n\nexport function AuthProvider({ children }) {\n  const [user, setUser] = useState(null);\n  return (\n    <AuthContext.Provider value={{ user, setUser }}>\n      {children}\n    </AuthContext.Provider>\n  );\n}\n\nexport const useAuth = () => useContext(AuthContext);",
    
    "context/LanguageContext.jsx": "import { createContext, useState, useContext } from 'react';\n\nconst LanguageContext = createContext();\n\nexport function LanguageProvider({ children }) {\n  const [language, setLanguage] = useState('en');\n  return (\n    <LanguageContext.Provider value={{ language, setLanguage }}>\n      {children}\n    </LanguageContext.Provider>\n  );\n}\n\nexport const useLanguageContext = () => useContext(LanguageContext);",
    
    "context/ProfileContext.jsx": "import { createContext, useState, useContext } from 'react';\n\nconst ProfileContext = createContext();\n\nexport function ProfileProvider({ children }) {\n  const [profile, setProfile] = useState({});\n  return (\n    <ProfileContext.Provider value={{ profile, setProfile }}>\n      {children}\n    </ProfileContext.Provider>\n  );\n}\n\nexport const useProfile = () => useContext(ProfileContext);",

    "data/mockData.js": "export const mockData = {};",
    "data/mockJobs.js": "export const mockJobs = [\n  { id: '1', title: 'Delivery Executive', company: 'Logistics Co' }\n];",
    "data/mockApplications.js": "export const mockApplications = [\n  { id: '1', jobId: '1', status: 'Pending' }\n];",

    "translations/en.js": "export default {\n  welcome: 'Welcome to LivPath AI'\n};",
    "translations/ta.js": "export default {\n  welcome: 'LivPath AI க்கு வரவேற்கிறோம்'\n};",
    "translations/hi.js": "export default {\n  welcome: 'LivPath AI में आपका स्वागत है'\n};",
    "translations/index.js": "import en from './en';\nimport ta from './ta';\nimport hi from './hi';\n\nexport const translations = {\n  en, ta, hi\n};",

    "hooks/useVoice.js": "import { useState } from 'react';\nexport const useVoice = () => {\n  const [isListening, setIsListening] = useState(false);\n  const [transcript, setTranscript] = useState('');\n  return { isListening, transcript, setIsListening, setTranscript };\n};",
    "hooks/useLanguage.js": "import { useLanguageContext } from '../context/LanguageContext';\nimport { translations } from '../translations';\nexport const useLanguage = () => {\n  const { language, setLanguage } = useLanguageContext();\n  const t = (key) => translations[language][key] || key;\n  return { language, setLanguage, t };\n};",

    "config/apiConfig.js": "export const apiConfig = {\n  baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',\n};",
    "config/routes.js": "export const routes = {\n  auth: '/api/auth',\n  jobs: '/api/jobs',\n};",

    "utils/constants.js": "export const CONSTANTS = {};",
    "utils/formatters.js": "export const formatDate = (date) => new Date(date).toLocaleDateString();",
    "utils/helpers.js": "export const delay = (ms) => new Promise(res => setTimeout(res, ms));",

    "routes/ProtectedRoute.jsx": "import { Navigate } from 'react-router-dom';\nimport { useAuth } from '../context/AuthContext';\n\nexport default function ProtectedRoute({ children }) {\n  const { user } = useAuth();\n  if (!user) return <Navigate to=\"/auth/phone\" />;\n  return children;\n}",
    
    "routes/AppRoutes.jsx": "import { Routes, Route } from 'react-router-dom';\nimport ProtectedRoute from './ProtectedRoute';\nimport PageLayout from '../components/layout/PageLayout';\n\nimport Home from '../pages/Home/Home';\nimport PhoneEntry from '../pages/Auth/PhoneEntry';\nimport OTPVerification from '../pages/Auth/OTPVerification';\nimport UserDetection from '../pages/Auth/UserDetection';\nimport CertificateVerification from '../pages/Certificate/CertificateVerification';\nimport PersonalDetails from '../pages/Profile/PersonalDetails';\nimport JobPreferences from '../pages/Profile/JobPreferences';\nimport ProfileManagement from '../pages/Profile/ProfileManagement';\nimport JobMatching from '../pages/Jobs/JobMatching';\nimport JobListings from '../pages/Jobs/JobListings';\nimport JobDetails from '../pages/Jobs/JobDetails';\nimport ReviewApplication from '../pages/Applications/ReviewApplication';\nimport ApplicationSuccess from '../pages/Applications/ApplicationSuccess';\nimport MyApplications from '../pages/Applications/MyApplications';\nimport ApplicationStatus from '../pages/Applications/ApplicationStatus';\n\nexport default function AppRoutes() {\n  return (\n    <PageLayout>\n      <Routes>\n        <Route path=\"/\" element={<Home />} />\n        <Route path=\"/auth/phone\" element={<PhoneEntry />} />\n        <Route path=\"/auth/otp\" element={<OTPVerification />} />\n        <Route path=\"/auth/user-detection\" element={<UserDetection />} />\n        <Route path=\"/certificate-verification\" element={<CertificateVerification />} />\n        <Route path=\"/personal-details\" element={<PersonalDetails />} />\n        <Route path=\"/job-preferences\" element={<JobPreferences />} />\n        <Route path=\"/job-matching\" element={<JobMatching />} />\n        <Route path=\"/jobs\" element={<JobListings />} />\n        <Route path=\"/jobs/:jobId\" element={<JobDetails />} />\n        <Route path=\"/application/review/:jobId\" element={<ReviewApplication />} />\n        <Route path=\"/application/success/:applicationId\" element={<ApplicationSuccess />} />\n        <Route path=\"/applications\" element={<MyApplications />} />\n        <Route path=\"/applications/:applicationId\" element={<ApplicationStatus />} />\n        <Route path=\"/profile\" element={<ProtectedRoute><ProfileManagement /></ProtectedRoute>} />\n      </Routes>\n    </PageLayout>\n  );\n}",

    "App.jsx": "import { BrowserRouter as Router } from 'react-router-dom';\nimport { AuthProvider } from './context/AuthContext';\nimport { LanguageProvider } from './context/LanguageContext';\nimport { ProfileProvider } from './context/ProfileContext';\nimport AppRoutes from './routes/AppRoutes';\n\nfunction App() {\n  return (\n    <AuthProvider>\n      <LanguageProvider>\n        <ProfileProvider>\n          <Router>\n            <AppRoutes />\n          </Router>\n        </ProfileProvider>\n      </LanguageProvider>\n    </AuthProvider>\n  );\n}\n\nexport default App;",

    "main.jsx": "import React from 'react';\nimport ReactDOM from 'react-dom/client';\nimport App from './App';\nimport './index.css';\n\nReactDOM.createRoot(document.getElementById('root')).render(\n  <React.StrictMode>\n    <App />\n  </React.StrictMode>,\n);",

    "index.css": "@tailwind base;\n@tailwind components;\n@tailwind utilities;\n\n:root {\n  --color-deep-navy: #12355B;\n  --color-primary-teal: #0F766E;\n  --color-amber-accent: #F59E0B;\n  --color-dark-text: #1F2937;\n  --color-soft-off-white: #F4F6F1;\n}\n\nbody {\n  margin: 0;\n  background-color: var(--color-soft-off-white);\n  color: var(--color-dark-text);\n  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;\n}"
}

for filepath, content in files.items():
    create_file(filepath, content)

print("Scaffolding completed.")
