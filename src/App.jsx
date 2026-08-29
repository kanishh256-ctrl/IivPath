import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { ProfileProvider } from './context/ProfileContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <ProfileProvider>
          <Router>
            <AppRoutes />
          </Router>
        </ProfileProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;