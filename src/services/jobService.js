import { mockJobs } from '../data/mockData';

export const jobService = {
  getMatchedJobs: async (profileData) => {
    // Simulate a network delay of 1.5 - 2 seconds
    await new Promise((resolve) => setTimeout(resolve, 1800));

    // Basic mock matching logic based on profileData
    // In a real scenario, this would be an API call passing profileData
    
    const prefs = profileData?.jobPreferences || {};
    const userSkills = (prefs.skills || []).map(s => s.toLowerCase());
    
    // Filter jobs based on skills or just return top matches if no skills provided
    let matched = [];
    
    if (userSkills.length > 0) {
      matched = mockJobs.filter(job => 
        job.skillsRequired.some(skill => userSkills.includes(skill.toLowerCase()))
      );
    }
    
    // Fallback: If no strict matches or no skills provided, return some default recommendations
    if (matched.length === 0) {
      matched = mockJobs.slice(0, 3);
    }

    return {
      success: true,
      jobs: matched,
      totalMatches: matched.length
    };
  },

  getJobById: async (jobId) => {
    // Simulate a network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const job = mockJobs.find(j => j.id === jobId);

    if (job) {
      return {
        success: true,
        job
      };
    } else {
      return {
        success: false,
        error: 'Job not found'
      };
    }
  }
};