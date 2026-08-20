// Auth Context for XYZ AI — Real Authentication State
import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, INDIAN_LANGUAGES, LanguageOption } from '../types';
import { apiService } from '../services/api';

interface AuthContextType {
  user: UserProfile | null;
  token: string | null;
  isLoading: boolean;
  language: string;
  setLanguage: (lang: string) => void;
  updateLanguagePreference: (lang: string) => void;
  currentLangMeta: LanguageOption;
  login: (email: string, pass: string) => Promise<{ success: boolean; error?: string; status?: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const cached = localStorage.getItem('xyz_user');
    return cached ? JSON.parse(cached) : null;
  });
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('xyz_token'));
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [language, setLanguageState] = useState<string>(() => localStorage.getItem('xyz_lang') || 'en');

  const currentLangMeta = INDIAN_LANGUAGES.find(l => l.code === language) || INDIAN_LANGUAGES[0];

  const refreshUser = async () => {
    const storedToken = localStorage.getItem('xyz_token');
    if (!storedToken) {
      setUser(null);
      setIsLoading(false);
      return;
    }

    try {
      const res = await apiService.getMe();
      if (res.user) {
        setUser(res.user);
        localStorage.setItem('xyz_user', JSON.stringify(res.user));
      } else {
        logout();
      }
    } catch (e) {
      console.warn('Auth token check warning:', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  const login = async (email: string, pass: string) => {
    setIsLoading(true);
    try {
      const res = await apiService.login(email, pass);
      if (res.token && res.user) {
        setToken(res.token);
        setUser(res.user);
        localStorage.setItem('xyz_token', res.token);
        localStorage.setItem('xyz_user', JSON.stringify(res.user));
        if (res.user.preferredLanguage) {
          setLanguage(res.user.preferredLanguage);
        }
        return { success: true };
      }
      return { success: false, error: res.error || 'Login failed.', status: res.status };
    } catch (err: any) {
      return { success: false, error: err.message || 'Network error during login.' };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('xyz_token');
    localStorage.removeItem('xyz_user');
    apiService.logout().catch(() => {});
  };

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
    localStorage.setItem('xyz_lang', lang);
    const meta = INDIAN_LANGUAGES.find(l => l.code === lang);
    document.documentElement.dir = meta?.dir || 'ltr';
    document.documentElement.lang = lang;
  };

  const updateLanguagePreference = (lang: string) => setLanguage(lang);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        language,
        setLanguage,
        updateLanguagePreference,
        currentLangMeta,
        login,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
