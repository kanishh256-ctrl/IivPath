export const sendOTP = async (phoneNumber) => {
  return { success: true };
};
export const verifyOTP = async (phoneNumber, otp) => {
  return { success: true, token: 'mock-token' };
};
export const checkUser = async (phoneNumber) => {
  return { isExistingUser: false };
};