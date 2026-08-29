export function getJobMatchInsights(job, profileData) {
  const prefs = profileData?.jobPreferences || {};
  const userSkills = (prefs.skills || []).map(s => s.toLowerCase());
  const jobSkills = (job.skillsRequired || []).map(s => s.toLowerCase());

  const matchedSkills = jobSkills.filter(skill => userSkills.includes(skill));
  const reasons = [];
  
  let matchScore = 0;

  // 1. Skill Match
  if (matchedSkills.length > 0) {
    if (matchedSkills.length === jobSkills.length) {
      matchScore += 3;
      reasons.push(`Matches your skills: ${matchedSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')}`);
    } else {
      matchScore += 2;
      reasons.push(`Partially matches your skills: ${matchedSkills.map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(', ')}`);
    }
  }

  // 2. Work Type Match
  if (prefs.workType && prefs.workType === job.workType) {
    matchScore += 1;
    reasons.push(`${job.workType} work, as you requested.`);
  }

  // 3. Location Match
  if (prefs.locationType === 'Specific' && prefs.specificLocation) {
    if (job.location.toLowerCase().includes(prefs.specificLocation.toLowerCase())) {
      matchScore += 1;
      reasons.push(`Located in your preferred area: ${prefs.specificLocation}.`);
    }
  } else {
    // If they didn't specify a strict location, assume it matches somewhat
    matchScore += 1;
    reasons.push(`Located near you in ${job.location}.`);
  }

  // Determine Level
  let level = 'partial';
  let message = 'Partial Match: You meet some of the requirements.';
  
  if (matchScore >= 4) {
    level = 'strong';
    message = 'Strong Match: Your skills and preferences align perfectly.';
  } else if (matchScore >= 2) {
    level = 'good';
    message = 'Good Match: This job fits well with your profile.';
  }

  return {
    level,
    message,
    matchedSkills,
    reasons
  };
}
