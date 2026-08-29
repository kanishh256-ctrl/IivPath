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

/**
 * Qualification gap for a job: what the user already has vs. what they would
 * need to learn (missing required skills + formal qualifications), plus whether
 * training is available. Used on the Job Details page and the Discover cards.
 */
export function getQualificationGap(job, profileData) {
  const userSkills = (profileData?.jobPreferences?.skills || []).map(s => s.toLowerCase());
  const required = job?.skillsRequired || [];
  const quals = job?.qualifications || [];

  const have = required.filter(s => userSkills.includes(s.toLowerCase()));
  const missingSkills = required.filter(s => !userSkills.includes(s.toLowerCase()));

  const toLearn = [
    ...missingSkills.map(label => ({ label, type: 'skill' })),
    ...quals.map(label => ({ label, type: 'qualification' })),
  ];

  const total = required.length + quals.length;
  const readiness = total === 0 ? 100 : Math.round((have.length / total) * 100);

  let level = 'ready';
  if (readiness < 40) level = 'stretch';
  else if (readiness < 80) level = 'close';

  return {
    have,
    toLearn,
    readiness,
    level,
    trainingAvailable: !!job?.trainingAvailable,
    trainingNote: job?.trainingNote || '',
  };
}

/** Skill overlap count between a job and the user's profile. */
export function skillOverlap(job, profileData) {
  const userSkills = (profileData?.jobPreferences?.skills || []).map(s => s.toLowerCase());
  return (job?.skillsRequired || []).filter(s => userSkills.includes(s.toLowerCase())).length;
}
