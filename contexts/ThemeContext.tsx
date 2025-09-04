import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { lightColors, darkColors } from '../theme/colors';

export type ThemeType = 'light' | 'dark';

interface ThemeColors {
  // Colores principales
  primaryYellow: string;
  primaryBlue: string;
  black: string;
  white: string;
  
  // Grises
  lightGray: string;
  darkGray: string;
  
  // Estados
  success: string;
  error: string;
  warning: string;
  
  // Fondo y superficies
  background: string;
  cardBackground: string;
  surfaceBackground: string;
  
  // Texto
  textPrimary: string;
  textSecondary: string;
  textOnPrimary: string;
}

interface ThemeContextType {
  theme: ThemeType;
  colors: ThemeColors;
  toggleTheme: () => void;
  setTheme: (theme: ThemeType) => void;
  isDark: boolean;
  isSystemTheme: boolean;
  setUseSystemTheme: (useSystem: boolean) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const systemColorScheme = useColorScheme();
  
  // Estado para controlar si usar el tema del sistema o manual
  const [useSystemTheme, setUseSystemTheme] = useState<boolean>(true);
  const [manualTheme, setManualTheme] = useState<ThemeType>('light');
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  // Efecto para inicializar el tema cuando se detecta el esquema del sistema
  useEffect(() => {
    if (systemColorScheme !== null && !isInitialized) {
      setIsInitialized(true);
    }
  }, [systemColorScheme, isInitialized]);

  // Determinar el tema actual basado en la configuración
  const getCurrentTheme = (): ThemeType => {
    if (useSystemTheme) {
      // Si systemColorScheme es null, usar 'dark' como fallback más conservador
      return systemColorScheme === 'dark' ? 'dark' : 'light';
    }
    return manualTheme;
  };

  const currentTheme = getCurrentTheme();   
  const colors = currentTheme === 'dark' ? darkColors : lightColors;
  const isDark = currentTheme === 'light';

  const toggleTheme = () => {
    if (useSystemTheme) {
      // Si estamos usando tema del sistema, cambiar a manual
      setUseSystemTheme(false);
      setManualTheme(isDark ? 'light' : 'dark');
    } else {
      // Si estamos en modo manual, solo cambiar el tema manual
      setManualTheme(prev => prev === 'light' ? 'dark' : 'light');
    }
  };

  const setTheme = (newTheme: ThemeType) => {
    setUseSystemTheme(false);
    setManualTheme(newTheme);
  };

  const setUseSystemThemeFunc = (useSystem: boolean) => {
    setUseSystemTheme(useSystem);
  };

  const value: ThemeContextType = {
    theme: currentTheme,
    colors,
    toggleTheme,
    setTheme,
    isDark,
    isSystemTheme: useSystemTheme,
    setUseSystemTheme: setUseSystemThemeFunc,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
