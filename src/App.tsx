import './App.css';
import MainScreen from './components/customComponents/MainScreen';
import SignUpModal from './components/customComponents/SignUpModal';
import { AuthProvider } from './context/Auth/AuthProvider';
import { PostProvider } from './context/Post/PostProvider';
import { useAuthContext } from './context/Auth/useAuthContext';
import { AnimatePresence } from 'motion/react';
import { ThemeProvider } from './context/Theme/theme-provider';

function AppContent() {
  const { isLoadingUser, userName } = useAuthContext();

  if (isLoadingUser) return null;

  return (
    <AnimatePresence mode='wait'>
      {userName ? <MainScreen key='main' /> : <SignUpModal key='signup' />}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <PostProvider>
          <AppContent />
        </PostProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
