import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('token')));

  useEffect(() => {
    const handleForcedLogout = () => {
      localStorage.removeItem('token');
      setUser(null);
      setLoading(false);
    };
    window.addEventListener('auth:logout', handleForcedLogout);

    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return () => window.removeEventListener('auth:logout', handleForcedLogout);
    }

    axiosClient.get('/auth/me')
      .then(({ data }) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));

    return () => window.removeEventListener('auth:logout', handleForcedLogout);
  }, []);

  const establishSession = useCallback(({ user: authenticatedUser, token }) => {
    localStorage.setItem('token', token);
    setUser(authenticatedUser);
  }, []);

  const login = useCallback(async (credentials) => {
    const { data } = await axiosClient.post('/auth/login', credentials);
    establishSession(data);
    return data.user;
  }, [establishSession]);

  const register = useCallback(async (details) => {
    const { data } = await axiosClient.post('/auth/register', details);
    establishSession(data);
    return data.user;
  }, [establishSession]);

  const logout = useCallback(async () => {
    try {
      await axiosClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout request failed; clearing the local session.', error);
    } finally {
      localStorage.removeItem('token');
      setUser(null);
    }
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    login,
    register,
    logout
  }), [user, loading, login, register, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
