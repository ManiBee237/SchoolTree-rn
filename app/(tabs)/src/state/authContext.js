import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router } from 'expo-router';

const AuthContext = createContext(undefined);
const API = "http://192.168.1.42:3000";  // or the same DEV_BASE you chose above
const res = await fetch(`${API}/auth/login`, {
  method: 'POST',
  headers: { 'Content-Type':'application/json' },
  body: JSON.stringify({ username, password, tenantKey }),
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // { id, username, role, dbname }
  const [accessToken, setAccessToken] = useState(null);
  const [refreshToken, setRefreshToken] = useState(null);
  const [bootstrapped, setBootstrapped] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const [[,u],[,a],[,r]] = await AsyncStorage.multiGet(['user','accessToken','refreshToken']);
        if (u && a) {
          setUser(JSON.parse(u));
          setAccessToken(a);
          if (r) setRefreshToken(r);
        }
      } finally {
        setBootstrapped(true);
      }
    })();
  }, []);

  const login = async ({ username, password, tenantKey }) => {
    // call your API (we'll set baseURL in client.js)
    const res = await fetch('https://YOUR-API-URL/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type':'application/json' },
      body: JSON.stringify({ username, password, tenantKey }),
    });
    if (!res.ok) {
      const err = await res.json().catch(()=>({message:'Login failed'}));
      throw new Error(err.message || 'Login failed');
    }
    const data = await res.json();
    const u = data?.user;
    const a = data?.tokens?.accessToken;
    const r = data?.tokens?.refreshToken;

    if (!u || !a) throw new Error('Invalid login response');

    setUser(u);
    setAccessToken(a);
    setRefreshToken(r || null);
    await AsyncStorage.multiSet([
      ['user', JSON.stringify(u)],
      ['accessToken', a],
      ['refreshToken', r || '']
    ]);

    // route by role (this app looks like the Teacher app)
    router.replace('/(drawer)/dashboard');
  };

  const logout = async () => {
    setUser(null);
    setAccessToken(null);
    setRefreshToken(null);
    await AsyncStorage.multiRemove(['user','accessToken','refreshToken']);
    router.replace('/');
  };

  const value = useMemo(() => ({
    bootstrapped,
    user,
    accessToken,
    refreshToken,
    isLoggedIn: !!user && !!accessToken,
    login,
    logout,
    setTokens: async ({ access, refresh }) => {
      if (access) { setAccessToken(access); await AsyncStorage.setItem('accessToken', access); }
      if (refresh !== undefined) { setRefreshToken(refresh); await AsyncStorage.setItem('refreshToken', refresh || ''); }
    },
  }), [bootstrapped, user, accessToken, refreshToken]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
