
import { createContext } from 'react';

export interface User {
  id: string;
  email: string;
  role: 'admin' | 'employee';
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);
