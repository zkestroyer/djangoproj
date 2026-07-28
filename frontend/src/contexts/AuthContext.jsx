import React, { createContext, useState, useEffect, useContext } from 'react';
import { getProfile, login as apiLogin, logout as apiLogout, register as apiRegister, updateProfile as apiUpdateProfile } from '../api/auth';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      loadProfile();
    } else {
      setLoading(false);
    }
  }, []);

  const loadProfile = async () => {
    try {
      const { data } = await getProfile();
      setUser(data);
    } catch (err) {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const { data } = await apiLogin(email, password);
    localStorage.setItem('access_token', data.access);
    localStorage.setItem('refresh_token', data.refresh);
    await loadProfile();
  };

  const logout = async () => {
    try {
      await apiLogout();
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      setUser(null);
    }
  };

  const register = async (userData) => {
    // userData already contains exactly what we need depending on flow
    await apiRegister(userData);
    // Don't auto-login if employee, as they need approval.
    // If admin, they are approved immediately.
    // Let's just try logging in; if it fails due to pending approval, the UI will catch it.
    await login(userData.email, userData.password);
  };

  const updateProfile = async (userData) => {
    const { data } = await apiUpdateProfile(userData);
    setUser(data);
    return data;
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    login,
    logout,
    register,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};
