import { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [phoneData, setPhoneData] = useState(null); // { countryCode: string, number: string }
  
  return (
    <AuthContext.Provider value={{ user, setUser, phoneData, setPhoneData }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);