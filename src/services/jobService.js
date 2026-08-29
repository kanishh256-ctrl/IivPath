import { mockJobs } from '../data/mockJobs';
export const getMatchedJobs = async (profileId) => mockJobs;
export const getJobs = async () => mockJobs;
export const getJobById = async (jobId) => mockJobs.find(j => j.id === jobId);