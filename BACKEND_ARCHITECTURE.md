# Implementación Backend para Sistema de Beneficios

## 🗄️ **Estructura de Base de Datos**

```sql
-- Tabla de usuarios
CREATE TABLE users (
    id UUID PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    dni VARCHAR(20) UNIQUE NOT NULL,
    points INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de beneficios disponibles
CREATE TABLE benefits (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    points_required INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    valid_from DATE,
    valid_to DATE,
    max_redemptions INTEGER, -- Límite de canjes totales
    created_at TIMESTAMP DEFAULT NOW()
);

-- Tabla de canjes realizados
CREATE TABLE benefit_redemptions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    benefit_id UUID REFERENCES benefits(id),
    points_used INTEGER NOT NULL,
    redeemed_at TIMESTAMP DEFAULT NOW(),
    status ENUM('active', 'used', 'expired') DEFAULT 'active',
    qr_code VARCHAR(255), -- Para validación en tienda
    expires_at TIMESTAMP,
    UNIQUE(user_id, benefit_id) -- Un usuario puede canjear cada beneficio solo una vez
);

-- Tabla de transacciones de puntos
CREATE TABLE point_transactions (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    amount INTEGER NOT NULL, -- Positivo para suma, negativo para resta
    type ENUM('earned', 'redeemed', 'bonus', 'penalty', 'adjustment'),
    description VARCHAR(255),
    reference_id UUID, -- ID del canje o actividad que generó los puntos
    created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔌 **API Endpoints**

### **Gestión de Puntos**
```typescript
// GET /api/users/:id/points
// Obtener puntos actuales del usuario
interface PointsResponse {
  userId: string;
  currentPoints: number;
  totalEarned: number;
  totalSpent: number;
}

// POST /api/users/:id/points
// Añadir puntos (admin)
interface AddPointsRequest {
  amount: number;
  type: 'earned' | 'bonus' | 'adjustment';
  description: string;
}
```

### **Gestión de Beneficios**
```typescript
// GET /api/benefits
// Obtener beneficios disponibles
interface BenefitsResponse {
  benefits: Array<{
    id: string;
    title: string;
    description: string;
    pointsRequired: number;
    validFrom: string;
    validTo: string;
    isActive: boolean;
    canRedeem: boolean; // Calculado según puntos del usuario
    alreadyRedeemed: boolean;
  }>;
}

// POST /api/benefits/:id/redeem
// Canjear un beneficio
interface RedeemRequest {
  userId: string;
}

interface RedeemResponse {
  success: boolean;
  redemptionId: string;
  qrCode: string; // Para mostrar en tienda
  message: string;
  remainingPoints: number;
}
```

### **Gestión de Canjes**
```typescript
// GET /api/users/:id/redemptions
// Historial de canjes del usuario
interface RedemptionsResponse {
  redemptions: Array<{
    id: string;
    benefitTitle: string;
    pointsUsed: number;
    redeemedAt: string;
    status: 'active' | 'used' | 'expired';
    qrCode: string;
    expiresAt: string;
  }>;
}

// PUT /api/redemptions/:id/use
// Marcar canje como usado (desde tienda)
interface UseRedemptionRequest {
  storeId: string;
  staffId: string;
}
```

## 🔐 **Seguridad y Validaciones**

### **Autenticación**
```typescript
// Middleware de autenticación
const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  
  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};
```

### **Validaciones de Canje**
```typescript
const validateRedemption = async (userId: string, benefitId: string) => {
  // 1. Verificar que el usuario existe y tiene cuota al día
  const user = await getUserWithQuotaStatus(userId);
  if (!user.quotaValid) {
    throw new Error('Cuota no está al día');
  }
  
  // 2. Verificar que el beneficio existe y está activo
  const benefit = await getBenefit(benefitId);
  if (!benefit || !benefit.isActive) {
    throw new Error('Beneficio no disponible');
  }
  
  // 3. Verificar fechas de validez
  const now = new Date();
  if (now < benefit.validFrom || now > benefit.validTo) {
    throw new Error('Beneficio fuera de período de validez');
  }
  
  // 4. Verificar que el usuario tiene suficientes puntos
  if (user.points < benefit.pointsRequired) {
    throw new Error('Puntos insuficientes');
  }
  
  // 5. Verificar que no ha sido canjeado previamente
  const existingRedemption = await getRedemption(userId, benefitId);
  if (existingRedemption) {
    throw new Error('Beneficio ya canjeado');
  }
  
  // 6. Verificar límite máximo de canjes
  if (benefit.maxRedemptions) {
    const totalRedemptions = await countRedemptions(benefitId);
    if (totalRedemptions >= benefit.maxRedemptions) {
      throw new Error('Límite de canjes alcanzado');
    }
  }
  
  return true;
};
```

## 📱 **Frontend Actualizado**

### **Servicio API**
```typescript
// services/benefitsApi.ts
class BenefitsAPI {
  private baseURL = process.env.EXPO_PUBLIC_API_URL;
  
  async getUser Points(userId: string): Promise<PointsResponse> {
    const response = await fetch(`${this.baseURL}/users/${userId}/points`, {
      headers: { 
        'Authorization': `Bearer ${await getAuthToken()}`,
        'Content-Type': 'application/json'
      }
    });
    
    if (!response.ok) {
      throw new Error('Error al obtener puntos');
    }
    
    return response.json();
  }
  
  async redeemBenefit(benefitId: string): Promise<RedeemResponse> {
    const response = await fetch(`${this.baseURL}/benefits/${benefitId}/redeem`, {
      method: 'POST',
      headers: { 
        'Authorization': `Bearer ${await getAuthToken()}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ userId: await getCurrentUserId() })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Error al canjear beneficio');
    }
    
    return response.json();
  }
  
  async getBenefits(): Promise<BenefitsResponse> {
    const userId = await getCurrentUserId();
    const response = await fetch(`${this.baseURL}/benefits?userId=${userId}`, {
      headers: { 
        'Authorization': `Bearer ${await getAuthToken()}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.json();
  }
}
```

### **Contexto Actualizado**
```typescript
// contexts/BenefitsContext.tsx
export const BenefitsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userPoints, setUserPoints] = useState<number>(0);
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [redemptions, setRedemptions] = useState<Redemption[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  
  const api = new BenefitsAPI();
  
  const loadUserData = async () => {
    try {
      setLoading(true);
      const [pointsData, benefitsData, redemptionsData] = await Promise.all([
        api.getUserPoints(userId),
        api.getBenefits(),
        api.getRedemptions(userId)
      ]);
      
      setUserPoints(pointsData.currentPoints);
      setBenefits(benefitsData.benefits);
      setRedemptions(redemptionsData.redemptions);
    } catch (error) {
      console.error('Error loading user data:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const redeemBenefit = async (benefitId: string): Promise<boolean> => {
    try {
      setLoading(true);
      const result = await api.redeemBenefit(benefitId);
      
      if (result.success) {
        // Actualizar datos locales
        setUserPoints(result.remainingPoints);
        await loadUserData(); // Recargar todo para asegurar consistencia
        
        // Mostrar QR code o código de canje
        Alert.alert(
          '¡Beneficio Canjeado!',
          `${result.message}\nCódigo: ${result.qrCode}`,
          [{ text: 'Guardar en Fotos', onPress: () => saveQRCode(result.qrCode) }]
        );
        
        return true;
      }
      
      return false;
    } catch (error) {
      Alert.alert('Error', error.message);
      return false;
    } finally {
      setLoading(false);
    }
  };
  
  // Resto de la implementación...
};
```

## 🎯 **Características Adicionales**

### **QR Codes para Validación**
- Cada canje genera un QR único
- Las tiendas escanean para validar
- Sistema de expiración automática

### **Auditoría Completa**
- Registro de todas las transacciones
- Logs de actividad del usuario
- Reportes para administradores

### **Notificaciones**
- Push notifications al canjear
- Recordatorios de beneficios próximos a vencer
- Nuevos beneficios disponibles

### **Sistema de Roles**
- Usuarios normales: Solo pueden canjear
- Staff de tienda: Pueden validar canjes
- Administradores: Gestión completa

## 🔄 **Migración del Código Actual**

Para migrar el código actual, necesitarías:

1. **Reemplazar AsyncStorage** con llamadas a API
2. **Añadir autenticación** a todas las requests
3. **Manejar estados de carga** y errores de red
4. **Implementar cache local** para experiencia offline
5. **Añadir validaciones de servidor** en lugar de cliente

¿Te gustaría que implemente alguna parte específica de esta arquitectura backend?
