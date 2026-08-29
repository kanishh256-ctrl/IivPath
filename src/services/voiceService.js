let demoIndex = 0;
const demoTranscripts = [
  "I know tailoring and embroidery. I want full-time work in Salem.",
  "I have experience in cooking and I am looking for part-time work in Chennai.",
  "I can do driving and delivery work. I am looking for work near me."
];

/**
 * Simulates browser speech recognition for the prototype.
 * @param {function} onTranscript - Callback when transcript is received
 * @param {function} onError - Callback on error
 * @param {function} onEnd - Callback when listening ends
 * @returns {function} stop function to abort listening
 */
export const startListening = (onTranscript, onError, onEnd) => {
  // For the prototype, we simulate speaking by waiting 3 seconds 
  // and returning a hardcoded mock transcript.
  // In a production app, this would initialize window.webkitSpeechRecognition.
  
  const timeoutId = setTimeout(() => {
    onTranscript(demoTranscripts[demoIndex]);
    demoIndex = (demoIndex + 1) % demoTranscripts.length;
    if (onEnd) onEnd();
  }, 3000);

  return () => {
    clearTimeout(timeoutId);
    if (onEnd) onEnd();
  };
};

/**
 * Simulates NLP extraction of structured data from a voice transcript.
 * @param {string} transcript 
 * @returns {object} structured personal details
 */
export const processTranscript = async (transcript) => {
  // Simulate network/processing delay
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Mock NLP extraction based on the expected prototype phrase
  return {
    fullName: "Kanishka R",
    age: "25",
    dob: "",
    gender: "female",
    location: "Salem",
    education: ""
  };
};

/**
 * Simulates NLP extraction for Job Preferences.
 * Uses lightweight pattern matching for the prototype.
 * @param {string} transcript
 * @returns {object} structured job preferences
 */
export const processJobPreferencesTranscript = async (transcript) => {
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const text = transcript.toLowerCase();
  
  const result = {
    skills: [],
    workType: "Any",
    locationType: "Anywhere",
    specificLocation: "",
    hasExperience: false,
    experienceDescription: ""
  };
  
  // Pattern matching for skills
  if (text.includes("tailoring")) result.skills.push("Tailoring");
  if (text.includes("embroidery")) result.skills.push("Embroidery");
  if (text.includes("cooking")) result.skills.push("Cooking");
  if (text.includes("driving")) result.skills.push("Driving");
  if (text.includes("delivery")) result.skills.push("Delivery");
  
  // Pattern matching for work type
  if (text.includes("full-time") || text.includes("full time")) {
    result.workType = "Full-time";
  } else if (text.includes("part-time") || text.includes("part time")) {
    result.workType = "Part-time";
  } else if (text.includes("temporary") || text.includes("temp")) {
    result.workType = "Temporary";
  }
  
  // Pattern matching for location
  if (text.includes("near me") || text.includes("nearby")) {
    result.locationType = "Near me";
  } else if (text.includes("district")) {
    result.locationType = "Within my district";
  } else {
    // Check for specific cities
    if (text.includes("salem")) {
      result.locationType = "Specific";
      result.specificLocation = "Salem";
    } else if (text.includes("chennai")) {
      result.locationType = "Specific";
      result.specificLocation = "Chennai";
    } else if (text.includes("coimbatore")) {
      result.locationType = "Specific";
      result.specificLocation = "Coimbatore";
    }
  }
  
  // Pattern matching for experience
  if (text.includes("experience in")) {
    result.hasExperience = true;
    if (text.includes("cooking")) {
      result.experienceDescription = "Experience in cooking";
    } else if (text.includes("tailoring")) {
      result.experienceDescription = "Experience in tailoring";
    } else {
      result.experienceDescription = "Previous work experience mentioned";
    }
  }

  return result;
};