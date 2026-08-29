let mockApplications = [
  {
    applicationId: "APP-101",
    jobId: "1",
    jobTitle: "Data Entry Assistant",
    company: "XYZ Services",
    location: "Salem",
    workType: "Full-time",
    status: "under_review",
    appliedAt: new Date(Date.now() - 86400000 * 2).toISOString()
  },
  {
    applicationId: "APP-102",
    jobId: "2",
    jobTitle: "Store Assistant",
    company: "Metro Mart",
    location: "Salem",
    workType: "Full-time",
    status: "interview",
    appliedAt: new Date(Date.now() - 86400000 * 5).toISOString()
  },
  {
    applicationId: "APP-103",
    jobId: "3",
    jobTitle: "Warehouse Assistant",
    company: "Logistics Solutions",
    location: "Salem",
    workType: "Full-time",
    status: "selected",
    appliedAt: new Date(Date.now() - 86400000 * 10).toISOString()
  }
];

export const applicationService = {
  submitApplication: async (applicationData) => {
    // Simulate a network/API delay for realism
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Here we would normally make an API call like:
    // return axios.post('/applications', applicationData);

    // Mock successful response
    const newApplication = {
      applicationId: "APP-" + Date.now(),
      jobId: applicationData.jobId,
      // For prototype, we simulate fetching job details using the applicationData
      // In reality, the backend would look up these details based on jobId.
      // We assume they are passed during submit for prototyping or use generic values
      jobTitle: applicationData.jobTitle || 'Tailor',
      company: applicationData.company || 'ABC Garments',
      location: applicationData.location || 'Salem',
      workType: applicationData.workType || 'Full-time',
      status: "submitted",
      appliedAt: new Date().toISOString()
    };
    
    mockApplications = [newApplication, ...mockApplications];

    return {
      success: true,
      applicationId: newApplication.applicationId,
      status: newApplication.status
    };
  },

  getMyApplications: async () => {
    await new Promise((resolve) => setTimeout(resolve, 800)); // Simulate delay
    return {
      success: true,
      applications: [...mockApplications]
    };
  }
};