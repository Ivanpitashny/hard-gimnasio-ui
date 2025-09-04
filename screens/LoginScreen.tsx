import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Dimensions,
  Image
} from 'react-native';
import { SafeAreaWrapper, DocumentInput, PasswordInput } from '../components';
import { useTheme } from '../contexts';
import { loginStyles, inputStyles } from '../styles/componentStyles';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
};

type LoginScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [dni, setDni] = useState('');
  const [password, setPassword] = useState('');
  const { height } = Dimensions.get('window');
  const { colors: themeColors } = useTheme();

  const handleLogin = () => {
    if (dni.trim()) {
      navigation.navigate('Home');
    } else {
      Alert.alert('Error', 'Por favor ingresa tu DNI');
    }
  };

  return (
    <SafeAreaWrapper style={{ flex: 1 }}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          contentContainerStyle={loginStyles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {/* Contenedor principal */}
          <View style={[
            loginStyles.cardContainer,
            {
              backgroundColor: themeColors.cardBackground,
              borderColor: themeColors.primaryYellow,
              minHeight: height * 0.7,
            }
          ]}>
            
            {/* Logo */}
            <View style={loginStyles.logoContainer}>
              <View style={[
                loginStyles.logoImageContainer,
                {
                  backgroundColor: themeColors.black,
                  borderColor: themeColors.primaryYellow,
                }
              ]}>
                <Image 
                  source={require('../assets/354358359_728641155934089_6310535642168060049_n.jpg')} 
                  style={loginStyles.logoImage} 
                />
              </View>

              {/* Título INICIAR SESIÓN */}
              <Text style={[
                loginStyles.titleText,
                { color: themeColors.textPrimary }
              ]}>
                INICIAR SESIÓN
              </Text>
            </View>

            {/* Formulario */}
            <View style={[
              inputStyles.formContainer,
              { backgroundColor: themeColors.primaryYellow }
            ]}>
              {/* Campo DNI */}
              <DocumentInput
                label="DNI"
                value={dni}
                onChangeText={setDni}
                placeholder="Ingresa tu DNI"
                maxLength={8}
                style={inputStyles.documentContainer}
              />

              {/* Campo CONTRASEÑA */}
              <PasswordInput
                label="CONTRASEÑA"
                value={password}
                onChangeText={setPassword}
                placeholder="Ingresa tu contraseña"
                style={inputStyles.passwordContainer}
              />
              
              {/* Botón INGRESAR */}
              <TouchableOpacity 
                style={[
                  loginStyles.loginButton,
                  { backgroundColor: themeColors.black }
                ]}
                onPress={handleLogin}
              >
                <Text style={[
                  loginStyles.loginButtonText,
                  { color: themeColors.primaryYellow }
                ]}>
                  INGRESAR
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaWrapper>
  );
};

export default LoginScreen;
