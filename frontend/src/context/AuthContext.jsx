import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import {
  getStoredDemoSession,
  signInDemo,
  signUpDemo,
  signOutDemo,
} from '../services/authService';
import { checkBackendHealth } from '../services/apiClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredDemoSession());
  const [backendStatus, setBackendStatus] = useState({
    checked: false,
    connected: false,
    baseUrl: '',
  });

  const refreshBackendStatus = useCallback(async () => {
    const result = await checkBackendHealth();
    setBackendStatus({ checked: true, ...result });
    return result;
  }, []);

  useEffect(() => {
    refreshBackendStatus();
  }, [refreshBackendStatus]);

  const signIn = useCallback(async (credentials) => {
    const session = await signInDemo(credentials);
    setUser(session);
    return session;
  }, []);

  const signUp = useCallback(async (payload) => {
    const session = await signUpDemo(payload);
    setUser(session);
    return session;
  }, []);

  const signOut = useCallback(() => {
    signOutDemo();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isSignedIn: Boolean(user),
        isDemoAuth: true,
        backendStatus,
        refreshBackendStatus,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
