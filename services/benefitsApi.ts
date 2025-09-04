// services/benefitsApi.ts - Ejemplo de integración con backend

interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

interface UserPoints {
  userId: string;
  currentPoints: number;
  totalEarned: number;
  totalSpent: number;
}

interface BenefitRedemption {
  id: string;
  benefitId: string;
  benefitTitle: string;
  pointsUsed: number;
  redeemedAt: string;
  status: 'active' | 'used' | 'expired';
  qrCode: string;
  expiresAt?: string;
}

export class BenefitsAPI {
  private baseURL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';
  
  private async getAuthHeaders(): Promise<HeadersInit> {
    const token = await this.getAuthToken();
    return {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
    };
  }
  
  private async getAuthToken(): Promise<string> {
    // Implementar obtención de token del storage seguro
    // return await SecureStore.getItemAsync('authToken');
    return 'mock-jwt-token';
  }
  
  private async getCurrentUserId(): Promise<string> {
    // Implementar obtención del ID del usuario autenticado
    return 'user-123';
  }
  
  async getUserPoints(): Promise<UserPoints> {
    const userId = await this.getCurrentUserId();
    const response = await fetch(`${this.baseURL}/users/${userId}/points`, {
      headers: await this.getAuthHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Error al obtener puntos del usuario');
    }
    
    const result: ApiResponse<UserPoints> = await response.json();
    
    if (!result.success) {
      throw new Error(result.error || 'Error desconocido');
    }
    
    return result.data!;
  }
  
  async redeemBenefit(benefitId: string): Promise<{
    success: boolean;
    redemptionId: string;
    qrCode: string;
    message: string;
    remainingPoints: number;
  }> {
    const userId = await this.getCurrentUserId();
    
    const response = await fetch(`${this.baseURL}/benefits/${benefitId}/redeem`, {
      method: 'POST',
      headers: await this.getAuthHeaders(),
      body: JSON.stringify({ userId }),
    });
    
    if (!response.ok) {
      const errorResult = await response.json();
      throw new Error(errorResult.error || 'Error al canjear beneficio');
    }
    
    const result = await response.json();
    return result.data;
  }
  
  async getUserRedemptions(): Promise<BenefitRedemption[]> {
    const userId = await this.getCurrentUserId();
    const response = await fetch(`${this.baseURL}/users/${userId}/redemptions`, {
      headers: await this.getAuthHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Error al obtener historial de canjes');
    }
    
    const result: ApiResponse<BenefitRedemption[]> = await response.json();
    return result.data || [];
  }
  
  async getBenefits(): Promise<Array<{
    id: string;
    title: string;
    description: string;
    pointsRequired: number;
    validFrom: string;
    validTo: string;
    isActive: boolean;
    canRedeem: boolean;
    alreadyRedeemed: boolean;
  }>> {
    const userId = await this.getCurrentUserId();
    const response = await fetch(`${this.baseURL}/benefits?userId=${userId}`, {
      headers: await this.getAuthHeaders(),
    });
    
    if (!response.ok) {
      throw new Error('Error al obtener beneficios');
    }
    
    const result = await response.json();
    return result.data || [];
  }
  
  async markRedemptionAsUsed(redemptionId: string, storeId: string): Promise<boolean> {
    const response = await fetch(`${this.baseURL}/redemptions/${redemptionId}/use`, {
      method: 'PUT',
      headers: await this.getAuthHeaders(),
      body: JSON.stringify({ storeId }),
    });
    
    if (!response.ok) {
      throw new Error('Error al marcar canje como usado');
    }
    
    const result = await response.json();
    return result.success;
  }
}

// Hook personalizado para usar la API
export const useApiIntegration = () => {
  const api = new BenefitsAPI();
  
  return {
    api,
    
    // Wrapper functions con manejo de errores
    getUserPoints: async () => {
      try {
        return await api.getUserPoints();
      } catch (error) {
        console.error('Error getting user points:', error);
        throw error;
      }
    },
    
    redeemBenefit: async (benefitId: string) => {
      try {
        return await api.redeemBenefit(benefitId);
      } catch (error) {
        console.error('Error redeeming benefit:', error);
        throw error;
      }
    },
    
    getUserRedemptions: async () => {
      try {
        return await api.getUserRedemptions();
      } catch (error) {
        console.error('Error getting redemptions:', error);
        throw error;
      }
    },
    
    getBenefits: async () => {
      try {
        return await api.getBenefits();
      } catch (error) {
        console.error('Error getting benefits:', error);
        throw error;
      }
    },
  };
};
