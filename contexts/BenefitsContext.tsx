import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface RedeemedBenefit {
  benefitId: string;
  redeemedAt: Date;
  pointsUsed: number;
  title: string;
}

interface BenefitsContextType {
  userPoints: number;
  redeemedBenefits: RedeemedBenefit[];
  addPoints: (points: number) => void;
  redeemBenefit: (benefitId: string, pointsRequired: number, title: string) => Promise<boolean>;
  isBenefitRedeemed: (benefitId: string) => boolean;
  getRedeemedBenefit: (benefitId: string) => RedeemedBenefit | undefined;
  resetBenefits: () => void; // Para testing
}

const BenefitsContext = createContext<BenefitsContextType | undefined>(undefined);

const STORAGE_KEYS = {
  USER_POINTS: '@gym_user_points',
  REDEEMED_BENEFITS: '@gym_redeemed_benefits',
};

export const BenefitsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userPoints, setUserPoints] = useState<number>(340); // Puntos iniciales
  const [redeemedBenefits, setRedeemedBenefits] = useState<RedeemedBenefit[]>([]);

  // Cargar datos al inicializar
  useEffect(() => {
    loadData();
  }, []);

  // Guardar datos cuando cambien
  useEffect(() => {
    saveData();
  }, [userPoints, redeemedBenefits]);

  const loadData = async () => {
    try {
      const pointsData = await AsyncStorage.getItem(STORAGE_KEYS.USER_POINTS);
      const benefitsData = await AsyncStorage.getItem(STORAGE_KEYS.REDEEMED_BENEFITS);

      if (pointsData) {
        setUserPoints(parseInt(pointsData, 10));
      }

      if (benefitsData) {
        const parsed = JSON.parse(benefitsData);
        // Convertir las fechas de string a Date
        const benefits = parsed.map((benefit: any) => ({
          ...benefit,
          redeemedAt: new Date(benefit.redeemedAt),
        }));
        setRedeemedBenefits(benefits);
      }
    } catch (error) {
      console.error('Error loading benefits data:', error);
    }
  };

  const saveData = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEYS.USER_POINTS, userPoints.toString());
      await AsyncStorage.setItem(STORAGE_KEYS.REDEEMED_BENEFITS, JSON.stringify(redeemedBenefits));
    } catch (error) {
      console.error('Error saving benefits data:', error);
    }
  };

  const addPoints = (points: number) => {
    setUserPoints(prev => prev + points);
  };

  const redeemBenefit = async (benefitId: string, pointsRequired: number, title: string): Promise<boolean> => {
    // Verificar si ya está canjeado
    if (isBenefitRedeemed(benefitId)) {
      return false;
    }

    // Verificar si tiene suficientes puntos
    if (userPoints < pointsRequired) {
      return false;
    }

    // Procesar el canje
    const newRedeemedBenefit: RedeemedBenefit = {
      benefitId,
      redeemedAt: new Date(),
      pointsUsed: pointsRequired,
      title,
    };

    setRedeemedBenefits(prev => [...prev, newRedeemedBenefit]);
    setUserPoints(prev => prev - pointsRequired);

    return true;
  };

  const isBenefitRedeemed = (benefitId: string): boolean => {
    return redeemedBenefits.some(benefit => benefit.benefitId === benefitId);
  };

  const getRedeemedBenefit = (benefitId: string): RedeemedBenefit | undefined => {
    return redeemedBenefits.find(benefit => benefit.benefitId === benefitId);
  };

  const resetBenefits = () => {
    setUserPoints(340);
    setRedeemedBenefits([]);
    AsyncStorage.removeItem(STORAGE_KEYS.USER_POINTS);
    AsyncStorage.removeItem(STORAGE_KEYS.REDEEMED_BENEFITS);
  };

  const value: BenefitsContextType = {
    userPoints,
    redeemedBenefits,
    addPoints,
    redeemBenefit,
    isBenefitRedeemed,
    getRedeemedBenefit,
    resetBenefits,
  };

  return (
    <BenefitsContext.Provider value={value}>
      {children}
    </BenefitsContext.Provider>
  );
};

export const useBenefits = (): BenefitsContextType => {
  const context = useContext(BenefitsContext);
  if (!context) {
    throw new Error('useBenefits must be used within a BenefitsProvider');
  }
  return context;
};
