import React, { createContext, useContext, useState, useMemo } from 'react';

const UIContext = createContext(undefined);

export const UIProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const value = useMemo(() => ({
    loading,
    showLoader: () => setLoading(true),
    hideLoader: () => setLoading(false),
  }), [loading]);

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
};

export const useUI = () => {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
};
