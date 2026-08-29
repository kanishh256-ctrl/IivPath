export const sendOTP = async (phoneNumber) => {
  return { success: true };
};
export const verifyOTP = async (phoneData, otp) => {
  // Mock API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // The mock valid OTP is the last 6 digits of the phone number
  const expectedOtp = phoneData.number.slice(-6);
  
  if (otp === expectedOtp) {
    return { success: true, token: 'mock-token' };
  } else {
    throw new Error('Invalid OTP');
  }
};
export const checkUser = async (phoneNumber) => {
  return { isExistingUser: false };
};