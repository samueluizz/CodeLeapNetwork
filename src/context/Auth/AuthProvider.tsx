import { useState, useEffect } from 'react';
import { AuthContext } from './AuthContext';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [userName, setUserName] = useState<string | null>(null);
  const [isLoadingUser, setIsLoadingUser] = useState(true);

  useEffect(() => {
    const storedUserName = localStorage.getItem('userName');
    if (storedUserName) {
      setUserName(storedUserName);
    }
    setIsLoadingUser(false);
  }, []);

  const login = (name: string) => {
    setUserName(name);
    localStorage.setItem('userName', name);
  };

  const logout = () => {
    setUserName(null);
    localStorage.removeItem('userName');
  };

  return (
    <AuthContext.Provider value={{ userName, login, logout, isLoadingUser }}>
      {children}
    </AuthContext.Provider>
  );
}
