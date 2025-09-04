import React from 'react';
import { View, Text, TouchableOpacity, Image, ImageSourcePropType } from 'react-native';
import { colors } from '../theme';

interface BenefitCardProps {
  benefitId: string;
  title: string;
  validFrom: string;
  validTo: string;
  image?: ImageSourcePropType;
  pointsRequired?: number;
  pointsToUse?: number;
  isFree?: boolean;
  isUnlocked?: boolean;
  userPoints?: number; // Puntos del usuario para validar disponibilidad
  isRedeemed?: boolean; // Si el beneficio ya fue canjeado
  redeemedAt?: Date; // Cuándo fue canjeado
  onPress?: () => void;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ 
  benefitId,
  title, 
  validFrom, 
  validTo, 
  image,
  pointsRequired,
  pointsToUse,
  isFree,
  isUnlocked,
  userPoints = 0,
  isRedeemed = false,
  redeemedAt,
  onPress 
}) => {
  // Determinar si el beneficio está disponible
  const isAvailable = !isRedeemed && (isFree || (isUnlocked && (!pointsToUse || userPoints >= pointsToUse)));
  const isBlocked = !isFree && !isUnlocked;
  const needsMorePoints = !isFree && isUnlocked && pointsToUse && userPoints < pointsToUse && !isRedeemed;

  // Función para obtener el estilo del contenedor
  const getCardStyle = () => {
    if (isRedeemed) {
      return { 
        backgroundColor: '#2d5a2d', // Verde oscuro para canjeados
        borderWidth: 2, 
        borderColor: colors.success,
        opacity: 0.8 
      };
    }
    if (isBlocked) {
      return { backgroundColor: '#444444', opacity: 0.6 };
    }
    if (needsMorePoints) {
      return { backgroundColor: '#666666', borderWidth: 1, borderColor: colors.warning };
    }
    return { backgroundColor: '#666666' };
  };

  // Función para obtener el texto de estado
  const getStatusText = () => {
    if (isRedeemed) {
      const dateStr = redeemedAt ? new Date(redeemedAt).toLocaleDateString() : '';
      return `✅ Canjeado ${dateStr}`;
    }
    if (isFree) return '🆓 Gratis';
    if (isBlocked) return `🔒 ${pointsRequired} pts para desbloquear`;
    if (needsMorePoints) return `❌ Necesitas ${pointsToUse! - userPoints} pts más`;
    if (pointsToUse) return `⭐ ${pointsToUse} pts`;
    return '';
  };

  // Función para obtener el color del texto de estado
  const getStatusColor = () => {
    if (isRedeemed) return colors.success;
    if (isFree) return colors.success;
    if (isBlocked) return colors.lightGray;
    if (needsMorePoints) return colors.warning;
    return colors.primaryYellow;
  };

  return (
    <TouchableOpacity
      style={[
        {
          borderRadius: 10,
          padding: 15,
          marginBottom: 15,
          flexDirection: 'row',
          alignItems: 'center',
        },
        getCardStyle()
      ]}
      onPress={onPress}
      disabled={isBlocked}
    >
      {/* Imagen del beneficio */}
      <View style={{
        width: 60,
        height: 60,
        backgroundColor: colors.lightGray,
        borderRadius: 8,
        marginRight: 15,
        overflow: 'hidden',
      }}>
        {image ? (
          <Image 
            source={image} 
            style={{
              width: '100%',
              height: '100%',
              resizeMode: 'cover',
            }}
          />
        ) : (
          <View style={{
            width: '100%',
            height: '100%',
            backgroundColor: colors.lightGray,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Text style={{ color: colors.darkGray, fontSize: 12 }}>IMG</Text>
          </View>
        )}
        
        {/* Overlay para beneficios bloqueados o canjeados */}
        {(isBlocked || isRedeemed) && (
          <View style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: isRedeemed ? 'rgba(45, 90, 45, 0.8)' : 'rgba(0,0,0,0.7)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <Text style={{ color: colors.white, fontSize: 20 }}>
              {isRedeemed ? '✅' : '🔒'}
            </Text>
          </View>
        )}
      </View>
      
      {/* Contenido */}
      <View style={{ flex: 1 }}>
        <Text style={{
          color: colors.white,
          fontSize: 16,
          fontWeight: 'bold',
          marginBottom: 5,
        }}>
          {title}
        </Text>
        <Text style={{
          color: colors.white,
          fontSize: 12,
          marginBottom: 8,
        }}>
          Válido de {validFrom}{'\n'}a {validTo}
        </Text>
        
        {/* Estado de puntos */}
        <Text style={{
          color: getStatusColor(),
          fontSize: 12,
          fontWeight: 'bold',
          marginBottom: 8,
        }}>
          {getStatusText()}
        </Text>
        
        {onPress && !isBlocked && (
          <TouchableOpacity onPress={onPress}>
            <Text style={{
              color: colors.primaryYellow,
              fontSize: 12,
              fontWeight: 'bold',
            }}>
              {isRedeemed ? 'Ver Canjeado' : isAvailable ? 'Ver Más' : 'Ver Detalles'}
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default BenefitCard;
