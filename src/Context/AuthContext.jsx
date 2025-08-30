import React, { createContext, useEffect, useState } from 'react';
import { getUserDataApi } from '../services/authservices';

export const AuthContext = createContext();

export default function AuthContextProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('token'));
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState(null);

  async function getLoggedUserData() {
    setError(null);
    try {
      const response = await getUserDataApi();
      if (response.user) {
        setUserData(response.user);
      } else {
        setError(response.error || 'Failed to fetch user data');
        setIsLoggedIn(false);
        localStorage.removeItem('token');
      }
    } catch (err) {
      setError('Error fetching user data');
      setIsLoggedIn(false);
      localStorage.removeItem('token');
      console.error('getLoggedUserData error:', err);
    }
  }

  useEffect(() => {
    if (isLoggedIn) {
      getLoggedUserData();
    } else {
      setUserData(null);
    }
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn, userData, setUserData, error }}>
      {children}
    </AuthContext.Provider>
  );
}