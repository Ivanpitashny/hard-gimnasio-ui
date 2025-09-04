import React from "react";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Alert,
  Dimensions,
  ScrollView,
  Image,
  ImageSourcePropType,
} from "react-native";
import { commonStyles, colors, createThemeStyles } from "../theme";
import { Footer, SafeAreaWrapper } from "../components";
import { useNavigation, useQuota, useTheme, useBenefits } from "../contexts";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";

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
  BenefitForm: {
    mode: 'create' | 'edit';
    benefit?: {
      id: string;
      title: string;
      description: string;
      pointsRequired: number;
      image?: string;
    };
  };
};type BenefitDetailScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "BenefitDetail"
>;

const BenefitDetailScreen: React.FC<BenefitDetailScreenProps> = ({
  navigation,
  route,
}) => {
  const { height } = Dimensions.get("window");
  const { activeTab } = useNavigation();
  const { diasRestantes } = useQuota();
  const { colors: themeColors } = useTheme();
  const { userPoints: contextUserPoints, redeemBenefit, isBenefitRedeemed, getRedeemedBenefit } = useBenefits();
  
  // Verificar si el usuario tiene acceso de administrador (esto debería venir de un contexto de autenticación)
  const userHasAdminAccess = true; // Por ahora true para testing
  
  // Crear estilos dinámicos basados en el tema actual
  const styles = createThemeStyles(themeColors);
  
  const { 
    title, 
    validFrom, 
    validTo, 
    description, 
    image, 
    diasRestantes: routeDiasRestantes,
    pointsRequired,
    pointsToUse,
    isFree,
    isUnlocked,
    userPoints: routeUserPoints,
    isBlocked,
    isRedeemed: routeIsRedeemed
  } = route.params;

  // Generar un ID único para el beneficio basado en el título y descripción
  const benefitId = React.useMemo(() => {
    return `${title.toLowerCase().replace(/\s+/g, '-')}-${description.slice(0, 50).toLowerCase().replace(/\s+/g, '-')}`;
  }, [title, description]);

  // Usar puntos del contexto como fuente de verdad
  const finalUserPoints = contextUserPoints;
  
  // Usar estado de canje del contexto como fuente de verdad
  const finalIsRedeemed = isBenefitRedeemed(benefitId);
  const redeemedBenefit = getRedeemedBenefit(benefitId);

  // Usar diasRestantes del contexto si no se pasa por parámetros
  const finalDiasRestantes = routeDiasRestantes !== undefined ? routeDiasRestantes : diasRestantes;

  // Función para obtener el color del banner según los días restantes
  const getBannerColor = (dias: number) => {
    if (dias === 0) {
      return colors.error; // Rojo
    } else if (dias >= 1 && dias <= 5) {
      return colors.primaryYellow; // Amarillo
    } else {
      return colors.success; // Verde
    }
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

  // Función para obtener el mensaje del estado del beneficio
  const getBenefitStatusMessage = (dias: number) => {
    if (isBlocked) {
      return "Beneficio bloqueado";
    }
    if (finalIsRedeemed) {
      return "Beneficio ya canjeado";
    }
    if (dias === 0) {
      return "Beneficio no disponible - Cuota vencida";
    }
    if (pointsRequired && finalUserPoints < pointsRequired) {
      return `Necesitas ${pointsRequired} puntos (tienes ${finalUserPoints})`;
    }
    if (pointsRequired) {
      return `Canjeable por ${pointsRequired} puntos`;
    }
    return "Beneficio válido para usar";
  };

  // Función para determinar si el beneficio está disponible
  const isBenefitAvailable = () => {
    if (isBlocked || finalIsRedeemed || finalDiasRestantes === 0) {
      return false;
    }
    if (pointsRequired && finalUserPoints < pointsRequired) {
      return false;
    }
    return true;
  };

  // Función para obtener el color del botón/banner
  const getBenefitColor = () => {
    if (isBlocked) {
      return themeColors.darkGray;
    }
    if (finalIsRedeemed) {
      return themeColors.primaryYellow; // Yellow for redeemed
    }
    if (finalDiasRestantes === 0) {
      return themeColors.error;
    }
    if (pointsRequired && finalUserPoints < pointsRequired) {
      return themeColors.error;
    }
    return themeColors.success;
  };

  // Función para obtener el icono del beneficio
  const getBenefitIcon = () => {
    if (isBlocked) {
      return "🔒";
    }
    if (finalIsRedeemed) {
      return "✅";
    }
    if (diasRestantes === 0) {
      return "🚫";
    }
    if (pointsRequired && finalUserPoints < pointsRequired) {
      return "⭐";
    }
    if (pointsRequired) {
      return "⭐";
    }
    return "✅";
  };

  // Función para obtener el texto del botón
  const getButtonText = () => {
    if (isBlocked) {
      return "Beneficio Bloqueado";
    }
    if (finalIsRedeemed) {
      return "Ya Canjeado";
    }
    if (diasRestantes === 0) {
      return "No disponible";
    }
    if (pointsRequired && finalUserPoints < pointsRequired) {
      return "Puntos Insuficientes";
    }
    if (pointsRequired) {
      return "Canjear Beneficio";
    }
    return "Usar Beneficio";
  };

  const handleUseBenefit = async () => {
    // Check if benefit is blocked or user lacks quota
    if (isBlocked || diasRestantes === 0) {
      Alert.alert(
        "Beneficio no disponible",
        isBlocked 
          ? "Este beneficio está bloqueado"
          : "Para usar este beneficio debes tener la cuota al día",
        [{ text: "Entendido" }]
      );
      return;
    }

    // Check if benefit requires points and user has insufficient points
    if (pointsRequired && finalUserPoints < pointsRequired) {
      Alert.alert(
        "Puntos insuficientes",
        `Necesitas ${pointsRequired} puntos para canjear este beneficio. Tienes ${finalUserPoints} puntos.`,
        [{ text: "Entendido" }]
      );
      return;
    }

    // Check if benefit is already redeemed
    if (finalIsRedeemed) {
      const redeemedDate = redeemedBenefit?.redeemedAt?.toLocaleDateString() || '';
      Alert.alert(
        "Beneficio ya canjeado",
        `Ya has canjeado este beneficio el ${redeemedDate}.`,
        [{ text: "Entendido" }]
      );
      return;
    }

    // Determine the action type
    const actionText = pointsRequired ? "canjear" : "usar";
    const pointsText = pointsRequired ? ` por ${pointsRequired} puntos` : "";

    Alert.alert(
      `${actionText.charAt(0).toUpperCase() + actionText.slice(1)} Beneficio`,
      `¿Confirmas que quieres ${actionText} el beneficio de ${title}${pointsText}?`,
      [
        { text: "Cancelar", style: "cancel" },
        {
          text: actionText.charAt(0).toUpperCase() + actionText.slice(1),
          onPress: async () => {
            if (pointsRequired) {
              // Realizar el canje real
              const success = await redeemBenefit(benefitId, pointsRequired, title);
              if (success) {
                Alert.alert(
                  "¡Beneficio canjeado!",
                  `Has canjeado exitosamente tu beneficio. Se han descontado ${pointsRequired} puntos. Puntos restantes: ${finalUserPoints - pointsRequired}`,
                  [{ text: "Genial!", onPress: () => navigation.goBack() }]
                );
              } else {
                Alert.alert(
                  "Error",
                  "No se pudo canjear el beneficio. Verifica que tengas suficientes puntos.",
                  [{ text: "Entendido" }]
                );
              }
            } else {
              // Para beneficios gratuitos, solo mostrar confirmación
              Alert.alert(
                "¡Beneficio usado!",
                "Has usado exitosamente tu beneficio gratuito.",
                [{ text: "Genial!" }]
              );
            }
          },
        },
      ]
    );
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
        justifyContent: 'space-between',
      }}>
        <Text style={{
          color: themeColors.textPrimary,
          fontSize: 18,
          fontWeight: 'bold',
        }}>
          BeneficiosScreenDetail
        </Text>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 10,
        }}>
          {/* Botón Editar (solo para administradores) */}
          {userHasAdminAccess && (
            <TouchableOpacity
              style={{
                backgroundColor: themeColors.primaryYellow,
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 15,
              }}
              onPress={() => navigation.navigate('BenefitForm', { 
                mode: 'edit',
                benefit: {
                  id: '1', // Este ID debería venir del beneficio actual
                  title,
                  description,
                  pointsRequired: pointsRequired || 0,
                  image: image?.toString(),
                }
              })}
            >
              <Text style={{ 
                color: themeColors.black, 
                fontWeight: 'bold',
                fontSize: 12 
              }}>
                ✏️ Editar
              </Text>
            </TouchableOpacity>
          )}

          <Text style={{
            color: themeColors.primaryYellow,
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            Puntos: {finalUserPoints}
          </Text>
        </View>
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
        {/* Imagen del beneficio - Fuera de la card */}
        <View style={{
          backgroundColor: themeColors.lightGray,
          borderRadius: 15,
          height: 200,
          margin: 20,
          marginBottom: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}>
          {image ? (
            <Image
              source={image}
              style={{
                width: "100%",
                height: "100%",
                borderRadius: 15,
                resizeMode: "cover",
              }}
            />
          ) : (
            <Text style={{ 
              color: themeColors.darkGray, 
              fontSize: 16 
            }}>
              Imagen del beneficio
            </Text>
          )}
        </View>

        {/* Card principal */}
        <View style={{
          margin: 20,
          marginTop: 10,
          backgroundColor: themeColors.primaryYellow,
          borderRadius: 20,
          borderWidth: 3,
          borderColor: themeColors.black,
          padding: 20,
        }}>
          
          {/* Título del beneficio */}
          <Text style={{
            color: themeColors.black,
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 20,
          }}>
            {title}
          </Text>

          {/* Descripción */}
          <Text style={{
            color: themeColors.black,
            fontSize: 16,
            lineHeight: 24,
            textAlign: 'center',
            marginBottom: 20,
          }}>
            {description}
          </Text>

          {/* Puntos necesarios */}
          {pointsRequired && (
            <Text style={{
              color: themeColors.black,
              fontSize: 18,
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: 30,
            }}>
              Puntos Necesarios: {pointsRequired}
            </Text>
          )}

          {/* Botón de acción */}
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.black,
              borderRadius: 25,
              paddingVertical: 15,
              paddingHorizontal: 30,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={handleUseBenefit}
            disabled={!isBenefitAvailable()}
          >
            <Text style={{
              color: themeColors.white,
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              {getButtonText()}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Footer />
    </SafeAreaWrapper>
  );
};

export default BenefitDetailScreen;
