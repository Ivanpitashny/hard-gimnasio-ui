import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ScrollView,
} from 'react-native';
import { SafeAreaWrapper, PasswordInput } from '../components';
import { useTheme } from '../contexts';
import { changePasswordStyles, inputStyles } from '../styles/componentStyles';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Profile: undefined;
  ChangePassword: undefined;
};

type ChangePasswordScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ChangePassword'>;
};

const ChangePasswordScreen: React.FC<ChangePasswordScreenProps> = ({ navigation }) => {
  const { colors: themeColors } = useTheme();
  
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const validatePasswords = () => {
    // Validar contraseña actual
    if (!currentPassword.trim()) {
      Alert.alert('Error', 'Debes ingresar tu contraseña actual');
      return false;
    }

    // Validar nueva contraseña
    if (!newPassword.trim()) {
      Alert.alert('Error', 'Debes ingresar una nueva contraseña');
      return false;
    }

    if (newPassword.length < 6) {
      Alert.alert('Error', 'La nueva contraseña debe tener al menos 6 caracteres');
      return false;
    }

    // Validar confirmación
    if (newPassword !== confirmPassword) {
      Alert.alert('Error', 'Las contraseñas no coinciden');
      return false;
    }

    // Validar que no sea la misma contraseña
    if (currentPassword === newPassword) {
      Alert.alert('Error', 'La nueva contraseña debe ser diferente a la actual');
      return false;
    }

    return true;
  };

  const handleChangePassword = async () => {
    if (!validatePasswords()) return;

    setLoading(true);
    
    try {
      // Aquí iría la llamada a la API para cambiar la contraseña
      // Simular delay de red
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simular validación de contraseña actual
      // En una app real, esto se haría en el backend
      const isCurrentPasswordValid = currentPassword === "123456"; // Simulación
      
      if (!isCurrentPasswordValid) {
        Alert.alert('Error', 'La contraseña actual es incorrecta');
        setLoading(false);
        return;
      }

      Alert.alert(
        'Éxito',
        'Tu contraseña ha sido cambiada exitosamente',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'No se pudo cambiar la contraseña. Intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaWrapper style={{ ...changePasswordStyles.container, backgroundColor: themeColors.background }}>
      {/* Header */}
      <View style={[
        changePasswordStyles.header,
        {
          backgroundColor: themeColors.cardBackground,
          borderBottomColor: themeColors.primaryYellow,
        }
      ]}>
        <Text style={[
          changePasswordStyles.headerTitle,
          { color: themeColors.textPrimary }
        ]}>
          Cambiar Contraseña
        </Text>

        <TouchableOpacity
          style={[
            changePasswordStyles.backButton,
            { backgroundColor: themeColors.primaryYellow }
          ]}
          onPress={() => navigation.goBack()}
        >
          <Text style={[
            changePasswordStyles.backButtonText,
            { color: themeColors.black }
          ]}>
            ← Volver
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <View style={[
          changePasswordStyles.contentContainer,
          {
            backgroundColor: themeColors.cardBackground,
            borderColor: themeColors.primaryYellow,
          }
        ]}>
          
          {/* Instrucciones */}
          <View style={[
            changePasswordStyles.instructionsContainer,
            { backgroundColor: themeColors.surfaceBackground }
          ]}>
            <Text style={[
              changePasswordStyles.instructionsTitle,
              { color: themeColors.textPrimary }
            ]}>
              ℹ️ Instrucciones
            </Text>
            <Text style={[
              changePasswordStyles.instructionsText,
              { color: themeColors.textSecondary }
            ]}>
              • Ingresa tu contraseña actual{'\n'}
              • La nueva contraseña debe tener al menos 6 caracteres{'\n'}
              • Confirma la nueva contraseña{'\n'}
              • Por seguridad, no uses contraseñas fáciles de adivinar
            </Text>
          </View>

          {/* Formulario */}
          <Text style={[
            changePasswordStyles.formTitle,
            { color: themeColors.textPrimary }
          ]}>
            Actualizar Contraseña
          </Text>

          {/* Contraseña actual */}
          <PasswordInput
            label="Contraseña Actual"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Ingresa tu contraseña actual"
            style={inputStyles.container}
          />

          {/* Nueva contraseña */}
          <PasswordInput
            label="Nueva Contraseña"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Ingresa tu nueva contraseña"
            style={inputStyles.container}
          />

          {/* Confirmar nueva contraseña */}
          <PasswordInput
            label="Confirmar Nueva Contraseña"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Confirma tu nueva contraseña"
            style={inputStyles.container}
          />

          {/* Botones de acción */}
          <View style={changePasswordStyles.buttonContainer}>
            {/* Botón Cancelar */}
            <TouchableOpacity
              style={[
                changePasswordStyles.button,
                { backgroundColor: themeColors.lightGray }
              ]}
              onPress={() => navigation.goBack()}
            >
              <Text style={[
                changePasswordStyles.buttonText,
                { color: themeColors.white }
              ]}>
                Cancelar
              </Text>
            </TouchableOpacity>

            {/* Botón Cambiar */}
            <TouchableOpacity
              style={[
                changePasswordStyles.button,
                {
                  backgroundColor: themeColors.primaryYellow,
                  opacity: loading ? 0.7 : 1,
                }
              ]}
              onPress={handleChangePassword}
              disabled={loading}
            >
              <Text style={[
                changePasswordStyles.buttonText,
                { color: themeColors.black }
              ]}>
                {loading ? 'Cambiando...' : 'Cambiar Contraseña'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default ChangePasswordScreen;
