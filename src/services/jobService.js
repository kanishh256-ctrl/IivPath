import { mockJobs } from '../data/mockData';
import { skillOverlap } from '../utils/jobMatchUtils';

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Jobs the user can step into now — at least one shared skill (or the
 *  curated 'match' set when the user has no skills on file yet). */
function matchesFor(profileData) {
  const withOverlap = mockJobs
    .map((job) => ({ job, overlap: skillOverlap(job, profileData) }))
    .filter((x) => x.overlap > 0)
    .sort((a, b) => b.overlap - a.overlap)
    .map((x) => x.job);

  if (withOverlap.length > 0) return withOverlap;
  return mockJobs.filter((j) => j.category === 'match');
}

/** Nearby "next step" jobs — no shared skill yet, usually with training. */
function discoverFor(profileData) {
  const noOverlap = mockJobs.filter((job) => skillOverlap(job, profileData) === 0);
  const list = noOverlap.length > 0 ? noOverlap : mockJobs.filter((j) => j.category === 'discover');
  return [...list].sort((a, b) => {
    const rank = { high: 0, medium: 1, low: 2 };
    return (rank[a.demandLevel] ?? 1) - (rank[b.demandLevel] ?? 1);
  });
}

function applyFilters(jobs, { query = '', workType = 'All' } = {}) {
  const q = query.trim().toLowerCase();
  return jobs.filter((job) => {
    if (workType !== 'All' && job.workType !== workType) return false;
    if (!q) return true;
    const haystack = [
      job.title,
      job.company,
      job.location,
      ...(job.skillsRequired || []),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export const jobService = {
  /** Top skill matches — used by the Job Matching entry screen. */
  getMatchedJobs: async (profileData) => {
    await delay(1800);
    const matched = matchesFor(profileData);
    return { success: true, jobs: matched, totalMatches: matched.length };
  },

  /** Discover feed — nearby roles that need a new skill / short course. */
  getDiscoverJobs: async (profileData) => {
    await delay(900);
    const jobs = discoverFor(profileData);
    return { success: true, jobs, total: jobs.length };
  },

  /**
   * Listing page data. `tab` is 'matches' | 'discover'; `query` and `workType`
   * are optional client-side filters.
   */
  getJobs: async ({ tab = 'matches', query = '', workType = 'All' } = {}, profileData) => {
    await delay(700);
    const base = tab === 'discover' ? discoverFor(profileData) : matchesFor(profileData);
    const jobs = applyFilters(base, { query, workType });
    return { success: true, jobs, total: jobs.length, tab };
  },

  getJobById: async (jobId) => {
    await delay(600);
    const job = mockJobs.find((j) => j.id === jobId);
    return job ? { success: true, job } : { success: false, error: 'Job not found' };
  },
};
