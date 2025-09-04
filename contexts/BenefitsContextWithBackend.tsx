// contexts/BenefitsContextWithBackend.tsx - Ejemplo de implementación con backend

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Alert } from 'react-native';
import { BenefitsAPI } from '../services/benefitsApi';

interface RedeemedBenefit {
  benefitId: string;
  redeemedAt: Date;
  pointsUsed: number;
  title: string;
  qrCode: string;
  status: 'active' | 'used' | 'expired';
}

interface BenefitsContextType {
  userPoints: number;
  redeemedBenefits: RedeemedBenefit[];
  loading: boolean;
  error: string | null;
  
  // Funciones principales
  redeemBenefit: (benefitId: string, pointsRequired: number, title: string) => Promise<boolean>;
  isBenefitRedeemed: (benefitId: string) => boolean;
  getRedeemedBenefit: (benefitId: string) => RedeemedBenefit | undefined;
  refreshData: () => Promise<void>;
  
  // Funciones específicas del backend
  markRedemptionAsUsed: (redemptionId: string) => Promise<boolean>;
  getUserRedemptions: () => Promise<RedeemedBenefit[]>;
}

const BenefitsContext = createContext<BenefitsContextType | undefined>(undefined);

export const BenefitsProviderWithBackend: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userPoints, setUserPoints] = useState<number>(0);
  const [redeemedBenefits, setRedeemedBenefits] = useState<RedeemedBenefit[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  
  const api = new BenefitsAPI();

  // Cargar datos al inicializar
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Cargar puntos y canjes en paralelo
      const [pointsData, redemptionsData] = await Promise.all([
        api.getUserPoints(),
        api.getUserRedemptions()
      ]);
      
      setUserPoints(pointsData.currentPoints);
      
      // Convertir datos del backend al formato local
      const convertedRedemptions = redemptionsData.map(redemption => ({
        benefitId: redemption.benefitId,
        redeemedAt: new Date(redemption.redeemedAt),
        pointsUsed: redemption.pointsUsed,
        title: redemption.benefitTitle,
        qrCode: redemption.qrCode,
        status: redemption.status,
      }));
      
      setRedeemedBenefits(convertedRedemptions);
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar datos';
      setError(errorMessage);
      console.error('Error refreshing data:', err);
      
      // Mostrar error al usuario solo si es crítico
      if (errorMessage.includes('network') || errorMessage.includes('unauthorized')) {
        Alert.alert('Error de Conexión', 'No se pudieron cargar los datos. Revisa tu conexión.');
      }
    } finally {
      setLoading(false);
    }
  };

  const redeemBenefit = async (benefitId: string, pointsRequired: number, title: string): Promise<boolean> => {
    try {
      setLoading(true);
      setError(null);
      
      // Validaciones locales antes de enviar al servidor
      if (userPoints < pointsRequired) {
        Alert.alert('Puntos Insuficientes', `Necesitas ${pointsRequired} puntos. Tienes ${userPoints}.`);
        return false;
      }
      
      if (isBenefitRedeemed(benefitId)) {
        Alert.alert('Beneficio ya Canjeado', 'Ya has canjeado este beneficio anteriormente.');
        return false;
      }
      
      // Realizar canje en el servidor
      const result = await api.redeemBenefit(benefitId);
      
      if (result.success) {
        // Actualizar estado local inmediatamente para UX
        setUserPoints(result.remainingPoints);
        
        const newRedemption: RedeemedBenefit = {
          benefitId,
          redeemedAt: new Date(),
          pointsUsed: pointsRequired,
          title,
          qrCode: result.qrCode,
          status: 'active',
        };
        
        setRedeemedBenefits(prev => [...prev, newRedemption]);
        
        // Mostrar éxito con QR code
        Alert.alert(
          '¡Beneficio Canjeado!',
          `${result.message}\n\nCódigo QR: ${result.qrCode}\nPuntos restantes: ${result.remainingPoints}`,
          [
            { text: 'Ver QR', onPress: () => showQRCode(result.qrCode) },
            { text: 'OK' }
          ]
        );
        
        // Refrescar datos del servidor para asegurar consistencia
        setTimeout(() => refreshData(), 1000);
        
        return true;
      }
      
      return false;
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al canjear beneficio';
      setError(errorMessage);
      
      Alert.alert('Error', errorMessage);
      return false;
      
    } finally {
      setLoading(false);
    }
  };

  const markRedemptionAsUsed = async (redemptionId: string): Promise<boolean> => {
    try {
      setLoading(true);
      
      const success = await api.markRedemptionAsUsed(redemptionId, 'store-123');
      
      if (success) {
        // Actualizar estado local
        setRedeemedBenefits(prev => 
          prev.map(redemption => 
            redemption.qrCode === redemptionId 
              ? { ...redemption, status: 'used' as const }
              : redemption
          )
        );
        
        Alert.alert('Éxito', 'Beneficio marcado como usado correctamente.');
      }
      
      return success;
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al marcar como usado';
      Alert.alert('Error', errorMessage);
      return false;
      
    } finally {
      setLoading(false);
    }
  };

  const isBenefitRedeemed = (benefitId: string): boolean => {
    return redeemedBenefits.some(benefit => benefit.benefitId === benefitId);
  };

  const getRedeemedBenefit = (benefitId: string): RedeemedBenefit | undefined => {
    return redeemedBenefits.find(benefit => benefit.benefitId === benefitId);
  };

  const getUserRedemptions = async (): Promise<RedeemedBenefit[]> => {
    try {
      const redemptions = await api.getUserRedemptions();
      return redemptions.map(redemption => ({
        benefitId: redemption.benefitId,
        redeemedAt: new Date(redemption.redeemedAt),
        pointsUsed: redemption.pointsUsed,
        title: redemption.benefitTitle,
        qrCode: redemption.qrCode,
        status: redemption.status,
      }));
    } catch (err) {
      console.error('Error getting user redemptions:', err);
      return [];
    }
  };

  // Función auxiliar para mostrar QR code
  const showQRCode = (qrCode: string) => {
    // Implementar modal o navegación para mostrar QR
    console.log('Showing QR Code:', qrCode);
  };

  const value: BenefitsContextType = {
    userPoints,
    redeemedBenefits,
    loading,
    error,
    redeemBenefit,
    isBenefitRedeemed,
    getRedeemedBenefit,
    refreshData,
    markRedemptionAsUsed,
    getUserRedemptions,
  };

  return (
    <BenefitsContext.Provider value={value}>
      {children}
    </BenefitsContext.Provider>
  );
};

export const useBenefitsWithBackend = (): BenefitsContextType => {
  const context = useContext(BenefitsContext);
  if (!context) {
    throw new Error('useBenefitsWithBackend must be used within a BenefitsProviderWithBackend');
  }
  return context;
};

// Hook para manejo de errores específicos
export const useApiErrorHandler = () => {
  const handleApiError = (error: any) => {
    if (error.message?.includes('unauthorized')) {
      // Redirigir a login
      Alert.alert('Sesión Expirada', 'Por favor inicia sesión nuevamente.');
      // navigation.navigate('Login');
    } else if (error.message?.includes('network')) {
      Alert.alert('Sin Conexión', 'Verifica tu conexión a internet.');
    } else {
      Alert.alert('Error', error.message || 'Ha ocurrido un error inesperado.');
    }
  };
  
  return { handleApiError };
};
