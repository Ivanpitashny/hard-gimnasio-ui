import React, { createContext, useContext, useState, ReactNode } from 'react';

interface QuotaContextType {
  diasRestantes: number;
  setDiasRestantes: (dias: number) => void;
  isQuotaValid: boolean;
  getQuotaStatus: () => 'expired' | 'warning' | 'valid';
  getQuotaColor: () => string;
  getQuotaMessage: () => string;
}

const QuotaContext = createContext<QuotaContextType | undefined>(undefined);

interface QuotaProviderProps {
  children: ReactNode;
}

export const QuotaProvider: React.FC<QuotaProviderProps> = ({ children }) => {
  // Días restantes de la cuota (valor inicial: 3 días)
  const [diasRestantes, setDiasRestantes] = useState<number>(3);

  // Validar si la cuota está al día
  const isQuotaValid = diasRestantes > 0;

  // Obtener el estado de la cuota
  const getQuotaStatus = (): 'expired' | 'warning' | 'valid' => {
    if (diasRestantes === 0) return 'expired';
    if (diasRestantes >= 1 && diasRestantes <= 5) return 'warning';
    return 'valid';
  };

  // Obtener el color según el estado de la cuota
  const getQuotaColor = (): string => {
    const status = getQuotaStatus();
    switch (status) {
      case 'expired': return '#DC3545'; // Rojo
      case 'warning': return '#CEDD00'; // Amarillo
      case 'valid': return '#28A745'; // Verde
      default: return '#DC3545';
    }
  };

  // Obtener el mensaje según el estado de la cuota
  const getQuotaMessage = (): string => {
    const status = getQuotaStatus();
    switch (status) {
      case 'expired': 
        return 'Cuota vencida - Renueva para acceder a beneficios';
      case 'warning': 
        return `¡Atención! Tu cuota vence en ${diasRestantes} ${diasRestantes === 1 ? 'día' : 'días'}`;
      case 'valid': 
        return `Cuota al día - ${diasRestantes} días restantes`;
      default: 
        return 'Estado de cuota desconocido';
    }
  };

  const value: QuotaContextType = {
    diasRestantes,
    setDiasRestantes,
    isQuotaValid,
    getQuotaStatus,
    getQuotaColor,
    getQuotaMessage,
  };

  return (
    <QuotaContext.Provider value={value}>
      {children}
    </QuotaContext.Provider>
  );
};

export const useQuota = (): QuotaContextType => {
  const context = useContext(QuotaContext);
  if (context === undefined) {
    throw new Error('useQuota must be used within a QuotaProvider');
  }
  return context;
};
