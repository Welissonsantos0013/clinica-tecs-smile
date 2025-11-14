"use client";

import { useState, useEffect } from 'react';

export function useAuthStatus() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkLoginStatus = () => {
      // This is a simplified check. In a real application, you might
      // validate a token with a backend API or check for a session cookie.
      const token = localStorage.getItem('token');
      setIsLoggedIn(!!token);
      setLoading(false);
    };

    checkLoginStatus();

    // Optional: Add event listener for storage changes if login/logout
    // can happen in other tabs/windows
    window.addEventListener('storage', checkLoginStatus);

    return () => {
      window.removeEventListener('storage', checkLoginStatus);
    };
  }, []);

  return { isLoggedIn, loading };
}
