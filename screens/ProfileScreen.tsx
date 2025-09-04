import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Switch,
  ScrollView,
} from 'react-native';
import { SafeAreaWrapper, Footer, RedeemedBenefits } from '../components';
import { useTheme, useBenefits } from '../contexts';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Profile: undefined;
  ChangePassword: undefined;
};

type ProfileScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Profile'>;
};

const ProfileScreen: React.FC<ProfileScreenProps> = ({ navigation }) => {
  const { colors: themeColors, toggleTheme, isDark } = useTheme();
  const { userPoints } = useBenefits();

  // Datos del usuario (estos deberían venir de un contexto de autenticación)
  const userData = {
    name: 'Ivan Pitashny',
    email: 'ivan@ejemplo.com',
    memberSince: '2023',
    points: userPoints, // Usar puntos del contexto
  };

  const handleLogout = () => {
    Alert.alert(
      'Cerrar Sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar Sesión',
          style: 'destructive',
          onPress: () => navigation.navigate('Login'),
        },
      ]
    );
  };

  const handleChangePassword = () => {
    navigation.navigate('ChangePassword');
  };

  return (
    <SafeAreaWrapper style={{ flex: 1, backgroundColor: themeColors.background }}>
      {/* Header */}
      <View style={{
        backgroundColor: themeColors.cardBackground,
        borderBottomWidth: 3,
        borderBottomColor: themeColors.primaryYellow,
        paddingHorizontal: 20,
        paddingVertical: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Text style={{
          color: themeColors.textPrimary,
          fontSize: 18,
          fontWeight: 'bold',
        }}>
          Perfil de Usuario
        </Text>
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
        {/* Card principal */}
        <View style={{
          margin: 20,
          backgroundColor: themeColors.cardBackground,
          borderRadius: 20,
          borderWidth: 3,
          borderColor: themeColors.primaryYellow,
          padding: 20,
        }}>
          
          {/* Información del usuario */}
          <View style={{
            alignItems: 'center',
            marginBottom: 30,
          }}>
            {/* Avatar placeholder */}
            <View style={{
              width: 80,
              height: 80,
              backgroundColor: themeColors.primaryYellow,
              borderRadius: 40,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 15,
            }}>
              <Text style={{
                color: themeColors.black,
                fontSize: 32,
                fontWeight: 'bold',
              }}>
                {userData.name.charAt(0)}
              </Text>
            </View>

            {/* Nombre */}
            <Text style={{
              color: themeColors.textPrimary,
              fontSize: 24,
              fontWeight: 'bold',
              marginBottom: 8,
            }}>
              {userData.name}
            </Text>

            {/* Email */}
            <Text style={{
              color: themeColors.textSecondary,
              fontSize: 16,
              marginBottom: 8,
            }}>
              {userData.email}
            </Text>

            {/* Puntos */}
            <View style={{
              backgroundColor: themeColors.primaryYellow,
              paddingHorizontal: 15,
              paddingVertical: 8,
              borderRadius: 15,
              marginBottom: 8,
            }}>
              <Text style={{
                color: themeColors.black,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                ⭐ {userData.points} puntos
              </Text>
            </View>

            {/* Miembro desde */}
            <Text style={{
              color: themeColors.textSecondary,
              fontSize: 14,
            }}>
              Miembro desde {userData.memberSince}
            </Text>
          </View>

          {/* Configuración de tema */}
          <View style={{
            backgroundColor: themeColors.surfaceBackground,
            borderRadius: 15,
            padding: 20,
            marginBottom: 20,
          }}>
            <Text style={{
              color: themeColors.textPrimary,
              fontSize: 18,
              fontWeight: 'bold',
              marginBottom: 15,
            }}>
              Configuración de Tema
            </Text>

            {/* Switch de tema con texto del estado actual */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 10,
            }}>
              <View style={{ flex: 1 }}>
                <Text style={{
                  color: themeColors.textPrimary,
                  fontSize: 16,
                  fontWeight: '600',
                }}>
                  {isDark ? '☀️ Tema claro activo' : '🌙 Tema oscuro activo'}
                </Text>
                <Text style={{
                  color: themeColors.textSecondary,
                  fontSize: 12,
                  marginTop: 2,
                }}>
                  Toca para cambiar al tema {isDark ? 'oscuro' : 'claro'}
                </Text>
              </View>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ 
                  false: themeColors.lightGray, 
                  true: themeColors.primaryYellow 
                }}
                thumbColor={isDark ? themeColors.black : themeColors.darkGray}
              />
            </View>
          </View>

          {/* Sección de seguridad */}
          <View style={{
            backgroundColor: themeColors.surfaceBackground,
            borderRadius: 15,
            padding: 20,
            marginBottom: 20,
          }}>
            <Text style={{
              color: themeColors.textPrimary,
              fontSize: 18,
              fontWeight: 'bold',
              marginBottom: 15,
            }}>
              Seguridad
            </Text>

            {/* Botón cambiar contraseña */}
            <TouchableOpacity
              style={{
                backgroundColor: themeColors.primaryYellow,
                borderRadius: 12,
                paddingVertical: 15,
                paddingHorizontal: 20,
                alignItems: 'center',
                flexDirection: 'row',
                justifyContent: 'center',
              }}
              onPress={handleChangePassword}
            >
              <Text style={{
                color: themeColors.black,
                fontSize: 16,
                fontWeight: 'bold',
                marginRight: 8,
              }}>
                🔑 Cambiar Contraseña
              </Text>
            </TouchableOpacity>
          </View>

          {/* Botón de cerrar sesión */}
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.error,
              borderRadius: 25,
              paddingVertical: 15,
              paddingHorizontal: 30,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={handleLogout}
          >
            <Text style={{
              color: themeColors.white,
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              Cerrar Sesión
            </Text>
          </TouchableOpacity>
        </View>

        {/* Beneficios canjeados */}
        <RedeemedBenefits showResetButton={true} />
      </ScrollView>

      <Footer />
    </SafeAreaWrapper>
  );
};

export default ProfileScreen;
