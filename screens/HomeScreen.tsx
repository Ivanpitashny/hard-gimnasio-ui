import React from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  TouchableOpacity, 
  Alert, 
  Dimensions,
  ScrollView,
  ImageSourcePropType
} from 'react-native';
import { commonStyles, colors, createThemeStyles } from '../theme';
import { Footer, BenefitCard, SafeAreaWrapper } from '../components';
import { useNavigation, useQuota, useTheme, useBenefits } from '../contexts';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  BenefitDetail: { 
    title: string;
    validFrom: string;
    validTo: string;
    description: string;
    image?: ImageSourcePropType;
    diasRestantes: number;
    pointsRequired?: number;
    pointsToUse?: number;
    isFree?: boolean;
    isUnlocked?: boolean;
    userPoints?: number;
    isBlocked?: boolean;
    isRedeemed?: boolean;
  };
  Benefits: undefined;
};

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>;
};

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const { height } = Dimensions.get('window');
  const { activeTab } = useNavigation();
  const { diasRestantes, isQuotaValid, getQuotaColor, getQuotaMessage } = useQuota();
  const { colors: themeColors } = useTheme();
  const { userPoints, isBenefitRedeemed, getRedeemedBenefit } = useBenefits();
  
  // Crear estilos dinámicos basados en el tema actual
  const styles = createThemeStyles(themeColors);

  // Función para obtener el color del banner según los días restantes
  const getBannerColor = (dias: number) => {
    return getQuotaColor();
  };

  // Función para obtener el color del texto
  const getTextColor = (dias: number) => {
    if (dias === 0) {
      return colors.white; // Texto blanco sobre rojo
    } else if (dias >= 1 && dias <= 5) {
      return colors.black; // Texto negro sobre amarillo
    } else {
      return colors.white; // Texto blanco sobre verde
    }
  };

  // Función para obtener el mensaje de la cuota
  const getCuotaMessage = (dias: number) => {
    if (dias === 0) {
      return "Cuota vencida, Contactarse para renovar";
    } else if (dias === 1) {
      return `Cuota: Queda ${dias} día`;
    } else {
      return `Cuota: Quedan ${dias} días`;
    }
  };

  return (
    <SafeAreaWrapper style={styles.container}>
        <View style={[styles.card, { minHeight: height * 0.8 }]}>
          {/* Header con bienvenida y botón de salir */}
          <View style={{ 
            flexDirection: 'row', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start',
            marginBottom: 20 
          }}>
            <View style={{ flex: 1 }}>
              <Text style={styles.welcomeText}>Bienvenido:</Text>
              <Text style={styles.nameText}>Ivan Pitashny</Text>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginTop: 8,
              }}>
                <Text style={{
                  color: themeColors.primaryYellow,
                  fontSize: 16,
                  fontWeight: 'bold',
                }}>
                  ⭐ {userPoints} puntos
                </Text>
              </View>
            </View>
          </View>

            {/* Línea separadora */}
          <View style={styles.separator} />
          
          {/* Banner de cuota */}
          <View style={[
            styles.yellowBanner, 
            { backgroundColor: getBannerColor(diasRestantes) }
          ]}>
            <Text style={[
              styles.yellowBannerText,
              { color: getTextColor(diasRestantes) }
            ]}>
              {getQuotaMessage()}
            </Text>
          </View>
          
          
          {/* Sección de Beneficios */}
          <Text style={styles.subtitle}>Beneficios</Text>
          {!isQuotaValid ? (
            /* Mensaje cuando la cuota está vencida */
            <View style={[
              styles.promoCard, 
              { 
                height: height > 700 ? 200 : 150, 
                padding: 15,
                backgroundColor: themeColors.error,
                justifyContent: 'center',
                alignItems: 'center'
              }
            ]}>
              <Text style={{ 
                color: themeColors.white, 
                fontWeight: 'bold', 
                fontSize: 16,
                textAlign: 'center',
                marginBottom: 10
              }}>
                ⚠️ Cuota Vencida
              </Text>
              <Text style={{ 
                color: themeColors.white, 
                fontSize: 14,
                textAlign: 'center',
                lineHeight: 20
              }}>
                Para ser beneficiario de las promociones se debe tener cuota al día
              </Text>
            </View>
          ) : (
            /* Beneficios normales cuando la cuota está al día */
            <>
              <BenefitCard
                benefitId="urban-sport"
                title="Urban Sport"
                validFrom="13/10/2025"
                validTo="12/12/2025"
                isFree={true}
                isUnlocked={true}
                userPoints={userPoints}
                isRedeemed={isBenefitRedeemed("urban-sport")}
                redeemedAt={getRedeemedBenefit("urban-sport")?.redeemedAt}
                onPress={() => navigation.navigate('BenefitDetail', {
                  title: "Urban Sport",
                  validFrom: "13/10/2025",
                  validTo: "12/12/2025",
                  description: "Descuento del 20% en toda la indumentaria deportiva. Válido para zapatillas, remeras, pantalones y accesorios deportivos. No acumulable con otras promociones.",
                  diasRestantes: diasRestantes,
                  isFree: true,
                  isUnlocked: true,
                  userPoints: userPoints,
                  isRedeemed: isBenefitRedeemed("urban-sport")
                })}
              />
              <BenefitCard
                benefitId="suplementos-pro"
                title="Suplementos Pro"
                validFrom="13/10/2025"
                validTo="12/12/2025"
                pointsRequired={100}
                pointsToUse={100}
                isUnlocked={true}
                userPoints={userPoints}
                isRedeemed={isBenefitRedeemed("suplementos-pro")}
                redeemedAt={getRedeemedBenefit("suplementos-pro")?.redeemedAt}
                onPress={() => navigation.navigate('BenefitDetail', {
                  title: "Suplementos Pro",
                  validFrom: "13/10/2025",
                  validTo: "12/12/2025",
                  description: "Descuento del 15% en suplementos deportivos. Incluye proteínas, pre-entrenamientos, vitaminas y minerales. Consulta por productos disponibles.",
                  diasRestantes: diasRestantes,
                  pointsRequired: 100,
                  isUnlocked: true,
                  userPoints: userPoints,
                  isRedeemed: isBenefitRedeemed("suplementos-pro")
                })}
              />
            </>
          )}
        </View>
      
      {/* Footer de navegación */}
      <Footer />
    </SafeAreaWrapper>
  );
};

export default HomeScreen;
