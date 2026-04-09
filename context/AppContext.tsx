import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'zh-CN' | 'zh-TW' | 'en';

interface AppContextType {
  isElderlyMode: boolean;
  toggleElderlyMode: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  userRole: 'resident' | 'volunteer' | 'property' | null;
  setUserRole: (role: 'resident' | 'volunteer' | 'property' | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isElderlyMode, setIsElderlyMode] = useState(false);
  const [language, setLanguage] = useState<Language>('zh-CN');
  const [userRole, setUserRole] = useState<'resident' | 'volunteer' | 'property' | null>(null);

  // Apply elderly mode styles to body
  useEffect(() => {
    if (isElderlyMode) {
      document.body.classList.add('elderly-mode');
    } else {
      document.body.classList.remove('elderly-mode');
    }
  }, [isElderlyMode]);

  const toggleElderlyMode = () => setIsElderlyMode(prev => !prev);

  return (
    <AppContext.Provider value={{ 
      isElderlyMode, 
      toggleElderlyMode, 
      language, 
      setLanguage, 
      userRole, 
      setUserRole 
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
