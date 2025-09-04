import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useBenefits, useTheme } from '../contexts';

interface RedeemedBenefitsProps {
  showResetButton?: boolean;
}

const RedeemedBenefits: React.FC<RedeemedBenefitsProps> = ({ showResetButton = false }) => {
  const { redeemedBenefits, resetBenefits, userPoints } = useBenefits();
  const { colors: themeColors } = useTheme();

  const handleReset = () => {
    Alert.alert(
      'Resetear Beneficios',
      '¿Estás seguro que quieres resetear todos los beneficios canjeados? Esta acción no se puede deshacer.',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Resetear',
          style: 'destructive',
          onPress: () => {
            resetBenefits();
            Alert.alert('Beneficios reseteados', 'Todos los beneficios han sido reseteados y tus puntos restaurados.');
          }
        }
      ]
    );
  };

  if (redeemedBenefits.length === 0) {
    return (
      <View style={{
        backgroundColor: themeColors.cardBackground,
        borderRadius: 15,
        padding: 20,
        margin: 20,
        borderWidth: 2,
        borderColor: themeColors.primaryYellow,
      }}>
        <Text style={{
          color: themeColors.textPrimary,
          fontSize: 18,
          fontWeight: 'bold',
          marginBottom: 10,
          textAlign: 'center',
        }}>
          🎁 Beneficios Canjeados
        </Text>
        <Text style={{
          color: themeColors.textSecondary,
          fontSize: 14,
          textAlign: 'center',
          marginBottom: 15,
        }}>
          Aún no has canjeado ningún beneficio.{'\n'}
          ¡Explora los beneficios disponibles y canjea tus puntos!
        </Text>
        <View style={{
          backgroundColor: themeColors.primaryYellow,
          borderRadius: 10,
          padding: 10,
          alignItems: 'center',
        }}>
          <Text style={{
            color: themeColors.black,
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            Puntos disponibles: {userPoints}
          </Text>
        </View>
        {showResetButton && (
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.error,
              borderRadius: 10,
              padding: 10,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={handleReset}
          >
            <Text style={{
              color: themeColors.white,
              fontSize: 14,
              fontWeight: 'bold',
            }}>
              🔄 Resetear Beneficios (Dev)
            </Text>
          </TouchableOpacity>
        )}
      </View>
    );
  }

  return (
    <View style={{
      backgroundColor: themeColors.cardBackground,
      borderRadius: 15,
      padding: 20,
      margin: 20,
      borderWidth: 2,
      borderColor: themeColors.primaryYellow,
    }}>
      <Text style={{
        color: themeColors.textPrimary,
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 15,
        textAlign: 'center',
      }}>
        🎁 Beneficios Canjeados ({redeemedBenefits.length})
      </Text>

      <View style={{
        backgroundColor: themeColors.primaryYellow,
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
        marginBottom: 15,
      }}>
        <Text style={{
          color: themeColors.black,
          fontSize: 16,
          fontWeight: 'bold',
        }}>
          Puntos disponibles: {userPoints}
        </Text>
      </View>

      <ScrollView 
        style={{ maxHeight: 300 }}
        showsVerticalScrollIndicator={false}
      >
        {redeemedBenefits.map((benefit, index) => (
          <View
            key={`${benefit.benefitId}-${index}`}
            style={{
              backgroundColor: themeColors.surfaceBackground,
              borderRadius: 10,
              padding: 15,
              marginBottom: 10,
              borderLeftWidth: 4,
              borderLeftColor: themeColors.success,
            }}
          >
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: 8,
            }}>
              <Text style={{
                color: themeColors.textPrimary,
                fontSize: 16,
                fontWeight: 'bold',
                flex: 1,
              }}>
                ✅ {benefit.title}
              </Text>
              <Text style={{
                color: themeColors.error,
                fontSize: 14,
                fontWeight: 'bold',
              }}>
                -{benefit.pointsUsed} pts
              </Text>
            </View>
            <Text style={{
              color: themeColors.textSecondary,
              fontSize: 12,
            }}>
              Canjeado el {benefit.redeemedAt.toLocaleDateString('es-ES', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
        ))}
      </ScrollView>

      {showResetButton && (
        <TouchableOpacity
          style={{
            backgroundColor: themeColors.error,
            borderRadius: 10,
            padding: 10,
            alignItems: 'center',
            marginTop: 15,
          }}
          onPress={handleReset}
        >
          <Text style={{
            color: themeColors.white,
            fontSize: 14,
            fontWeight: 'bold',
          }}>
            🔄 Resetear Beneficios (Dev)
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default RedeemedBenefits;
