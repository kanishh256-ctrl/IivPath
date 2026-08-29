import { mockApplications } from '../data/mockApplications';
export const submitApplication = async (jobId, profileId) => ({ success: true });
export const getApplications = async () => mockApplications;
export const getApplicationStatus = async (applicationId) => mockApplications.find(a => a.id === applicationId);