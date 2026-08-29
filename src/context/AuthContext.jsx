import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [phoneData, setPhoneData] = useState(null); // { countryCode: string, number: string }
  const [profileData, setProfileData] = useState(null); // stores confirmed personal details
  
  return (
    <AuthContext.Provider value={{ user, setUser, phoneData, setPhoneData, profileData, setProfileData }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);