import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PageLayout from '../components/layout/PageLayout';

import Home from '../pages/Home/Home';
import PhoneEntry from '../pages/Auth/PhoneEntry';
import OTPVerification from '../pages/Auth/OTPVerification';
import UserDetection from '../pages/Auth/UserDetection';
import CertificateVerification from '../pages/Certificate/CertificateVerification';
import PersonalDetails from '../pages/Profile/PersonalDetails';
import JobPreferences from '../pages/Profile/JobPreferences';
import ProfileSetupComplete from '../pages/Profile/ProfileSetupComplete';
import ProfileManagement from '../pages/Profile/ProfileManagement';
import JobMatching from '../pages/Jobs/JobMatching';
import JobListings from '../pages/Jobs/JobListings';
import JobDetails from '../pages/Jobs/JobDetails';
import ReviewApplication from '../pages/Applications/ReviewApplication';
import ApplicationSuccess from '../pages/Applications/ApplicationSuccess';
import MyApplications from '../pages/Applications/MyApplications';
import ApplicationStatus from '../pages/Applications/ApplicationStatus';

export default function AppRoutes() {
  return (
    <PageLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth/phone" element={<PhoneEntry />} />
        <Route path="/auth/otp" element={<OTPVerification />} />
        <Route path="/auth/user-detection" element={<UserDetection />} />
        <Route path="/certificate-verification" element={<CertificateVerification />} />
        <Route path="/personal-details" element={<PersonalDetails />} />
        <Route path="/job-preferences" element={<JobPreferences />} />
        <Route path="/profile-setup-complete" element={<ProfileSetupComplete />} />
        <Route path="/job-matching" element={<JobMatching />} />
        <Route path="/jobs" element={<JobListings />} />
        <Route path="/jobs/:jobId" element={<JobDetails />} />
        <Route path="/application/review/:jobId" element={<ReviewApplication />} />
        <Route path="/application/success/:applicationId" element={<ApplicationSuccess />} />
        <Route path="/applications" element={<MyApplications />} />
        <Route path="/applications/:applicationId" element={<ApplicationStatus />} />
        <Route path="/profile" element={<ProtectedRoute><ProfileManagement /></ProtectedRoute>} />
      </Routes>
    </PageLayout>
  );
}