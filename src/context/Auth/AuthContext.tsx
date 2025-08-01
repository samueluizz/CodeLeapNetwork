import { createContext } from 'react';

export interface AuthContextType {
  userName: string | null;
  login: (userName: string) => void;
  logout: () => void;
  isLoadingUser: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined,
);
