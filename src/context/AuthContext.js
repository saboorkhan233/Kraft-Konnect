// src/context/AuthContext.js
import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  // Check for existing user on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('kraftUser');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setCurrentUser(userData);
        setIsAuthenticated(true);

        // Load profile data if exists
        const savedProfile = localStorage.getItem(`kraftProfile_${userData.id}`);
        if (savedProfile) {
          const profileData = JSON.parse(savedProfile);
          setCurrentUser(prev => ({ ...prev, ...profileData }));
        }
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('kraftUser');
      }
    }
    setLoading(false);
  }, []);

  const login = (userData) => {
    setCurrentUser(userData);
    setIsAuthenticated(true);
    localStorage.setItem('kraftUser', JSON.stringify(userData));
  };

  const logout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('kraftUser');
  };

  const updateUser = (updatedData) => {
    setCurrentUser(prev => ({ ...prev, ...updatedData }));
    localStorage.setItem('kraftUser', JSON.stringify({ ...currentUser, ...updatedData }));
  };

  const value = {
    currentUser,
    isAuthenticated,
    login,
    logout,
    updateUser,
    loading
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};