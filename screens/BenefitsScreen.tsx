import React from 'react';
import { 
  View, 
  Text, 
  SafeAreaView, 
  TouchableOpacity, 
  Alert, 
  Dimensions,
  ScrollView,
  ImageSourcePropType,
  Modal
} from 'react-native';
import { commonStyles, colors, createThemeStyles } from '../theme';
import { Footer, BenefitCard, SafeAreaWrapper } from '../components';
import { useNavigation, useQuota, useTheme, useBenefits } from '../contexts';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ThemeProvider } from '../contexts/ThemeContext';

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
};

type BenefitsScreenProps = NativeStackScreenProps<RootStackParamList, 'Benefits'>;

interface Benefit {
  id: string;
  title: string;
  validFrom: string;
  validTo: string;
  description: string;
  image?: ImageSourcePropType;
  pointsRequired?: number; // Puntos necesarios para desbloquear/canjear
  pointsToUse?: number; // Puntos que se consumen al usar el beneficio
  isFree?: boolean; // Si es gratuito (no requiere puntos)
  isUnlocked?: boolean; // Si está desbloqueado (para beneficios premium)
}

const BenefitsScreen: React.FC<BenefitsScreenProps> = ({ navigation }) => {
  const { height } = Dimensions.get('window');
  const { activeTab } = useNavigation();
  const { diasRestantes, isQuotaValid } = useQuota();
  const { colors: themeColors, isDark } = useTheme();
  const { userPoints, isBenefitRedeemed, getRedeemedBenefit } = useBenefits();
  
  // Crear estilos dinámicos basados en el tema actual
  const styles = createThemeStyles(themeColors);
  
  // Verificar si el usuario tiene acceso de administrador (esto debería venir de un contexto de autenticación)
  const [userHasAdminAccess, setUserHasAdminAccess] = React.useState<boolean>(true); // Por ahora true para testing
  
  // Estados para el filtro
  const [showFilterModal, setShowFilterModal] = React.useState<boolean>(false);
  const [selectedFilter, setSelectedFilter] = React.useState<string>('todos');
  const [filteredBenefits, setFilteredBenefits] = React.useState<Benefit[]>([]);

  // Lista de beneficios (esto debería venir del backend)
  const benefits: Benefit[] = [
    {
      id: '1',
      title: 'Urban Sport',
      validFrom: '13/10/2025',
      validTo: '12/12/2025',
      description: 'Descuento del 20% en toda la indumentaria deportiva. Válido para zapatillas, remeras, pantalones y accesorios deportivos. No acumulable con otras promociones.',
      isFree: true, // Beneficio gratuito
    },
    {
      id: '2',
      title: 'Urban Sport Premium',
      validFrom: '13/10/2025',
      validTo: '12/12/2025',
      description: 'Descuento del 30% en suplementos deportivos premium. Incluye proteínas importadas, pre-entrenamientos y vitaminas especializadas.',
      pointsRequired: 100,
      pointsToUse: 50,
      isUnlocked: true,
    },
    {
      id: '3',
      title: 'Nutrición Deportiva',
      validFrom: '01/11/2025',
      validTo: '31/12/2025',
      description: 'Consulta nutricional gratuita con especialista en deportes. Incluye plan alimentario personalizado y seguimiento mensual.',
      pointsRequired: 200,
      pointsToUse: 100,
      isUnlocked: true,
    },
    {
      id: '4',
      title: 'Spa & Relax',
      validFrom: '15/10/2025',
      validTo: '15/01/2026',
      description: 'Masaje relajante de 60 minutos con 50% de descuento. Ideal para recuperación post-entrenamiento. Reserva con 48hs de anticipación.',
      pointsRequired: 300,
      pointsToUse: 150,
      isUnlocked: false, // Beneficio bloqueado
    },
    {
      id: '5',
      title: 'Entrenamiento Personal',
      validFrom: '01/12/2025',
      validTo: '31/12/2025',
      description: 'Sesión de entrenamiento personal de 1 hora con instructor certificado. Incluye plan de ejercicios personalizado.',
      pointsRequired: 500,
      pointsToUse: 250,
      isUnlocked: false, // Beneficio bloqueado
    },
  ];

  // Opciones de filtro
  const filterOptions = [
    { id: 'todos', label: 'Todos los beneficios', icon: '📋' },
    { id: 'gratuitos', label: 'Gratuitos', icon: '🆓' },
    { id: 'puntos', label: 'Con puntos', icon: '⭐' },
    { id: 'canjeados', label: 'Canjeados', icon: '✅' },
    { id: 'disponibles', label: 'Disponibles', icon: '🎯' },
    { id: 'desbloqueados', label: 'Desbloqueados', icon: '🔓' },
    { id: 'bloqueados', label: 'Bloqueados', icon: '🔒' },
    { id: 'deporte', label: 'Deportes y Fitness', icon: '🏃‍♂️' },
    { id: 'nutricion', label: 'Nutrición', icon: '🥗' },
    { id: 'spa', label: 'Spa y Relajación', icon: '💆‍♀️' },
  ];

  // Función para aplicar filtros
  const applyFilter = (filter: string) => {
    let filtered = [...benefits];
    
    switch (filter) {
      case 'gratuitos':
        filtered = benefits.filter(benefit => benefit.isFree === true);
        break;
      case 'puntos':
        filtered = benefits.filter(benefit => benefit.pointsRequired && benefit.pointsRequired > 0);
        break;
      case 'canjeados':
        filtered = benefits.filter(benefit => isBenefitRedeemed(benefit.id));
        break;
      case 'disponibles':
        filtered = benefits.filter(benefit => 
          !isBenefitRedeemed(benefit.id) && 
          (benefit.isFree === true || benefit.isUnlocked === true)
        );
        break;
      case 'desbloqueados':
        filtered = benefits.filter(benefit => benefit.isFree === true || benefit.isUnlocked === true);
        break;
      case 'bloqueados':
        filtered = benefits.filter(benefit => benefit.isUnlocked === false);
        break;
      case 'deporte':
        filtered = benefits.filter(benefit => 
          benefit.title.toLowerCase().includes('sport') || 
          benefit.description.toLowerCase().includes('deportiv') ||
          benefit.title.toLowerCase().includes('entrenamiento')
        );
        break;
      case 'nutricion':
        filtered = benefits.filter(benefit => 
          benefit.title.toLowerCase().includes('nutrición') || 
          benefit.description.toLowerCase().includes('nutri')
        );
        break;
      case 'spa':
        filtered = benefits.filter(benefit => 
          benefit.title.toLowerCase().includes('spa') || 
          benefit.description.toLowerCase().includes('masaje')
        );
        break;
      default:
        filtered = benefits;
    }
    
    setFilteredBenefits(filtered);
    setSelectedFilter(filter);
    setShowFilterModal(false);
  };

  // Inicializar filtros al cargar la pantalla
  React.useEffect(() => {
    applyFilter('todos');
  }, []);

  const handleBenefitPress = (benefit: Benefit) => {
    navigation.navigate('BenefitDetail', {
      title: benefit.title,
      validFrom: benefit.validFrom,
      validTo: benefit.validTo,
      description: benefit.description,
      image: benefit.image,
      diasRestantes: diasRestantes,
      // Información de puntos
      pointsRequired: benefit.pointsRequired,
      pointsToUse: benefit.pointsToUse,
      isFree: benefit.isFree,
      isUnlocked: benefit.isUnlocked,
      userPoints: userPoints,
      // Estado de canje
      isRedeemed: isBenefitRedeemed(benefit.id),
    });
  };

  return (
    <SafeAreaWrapper style={styles.container}>
      <View style={[styles.card, { minHeight: height * 0.8 }]}>
        {/* Header con título y botón de salir */}
        <View style={{ 
          flexDirection: 'row', 
          justifyContent: 'space-between', 
          alignItems: 'flex-start',
          marginBottom: 20 
        }}>
          <View style={{ flex: 1 }}>
            <Text style={styles.welcomeText}>Beneficios</Text>
            <Text style={styles.nameText}>Todos los descuentos</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            {/* Contador de puntos */}
            <View style={{
              backgroundColor: colors.black,
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 15,
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 8,
            }}>
              <Text style={{ color: colors.primaryYellow, fontSize: 16, marginRight: 5 }}>⭐</Text>
              <Text style={{
                color: colors.primaryYellow,
                fontSize: 14,
                fontWeight: 'bold',
              }}>
                {userPoints} pts
              </Text>
            </View>
            <TouchableOpacity 
              style={{
                backgroundColor: colors.primaryYellow,
                paddingHorizontal: 15,
                paddingVertical: 8,
                borderRadius: 20,
              }}
              onPress={() => navigation.goBack()}
            >
              <Text style={{ 
                color: colors.black, 
                fontWeight: 'bold',
                fontSize: 14 
              }}>
                Volver
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Botón Agregar Nuevo Beneficio (solo para administradores) */}
        {userHasAdminAccess && (
          <TouchableOpacity
            style={{
              backgroundColor: colors.success,
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 25,
              alignItems: 'center',
              marginBottom: 15,
              flexDirection: 'row',
              justifyContent: 'center',
            }}
            onPress={() => navigation.navigate('BenefitForm', { mode: 'create' })}
          >
            <Text style={{ 
              color: colors.white, 
              fontWeight: 'bold',
              fontSize: 16,
              marginRight: 8,
            }}>
              ➕ Agregar Nuevo Beneficio
            </Text>
          </TouchableOpacity>
        )}

        {/* Línea separadora */}
        <View style={commonStyles.separator} />

        {/* Barra de filtros */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 15,
        }}>
          <Text style={{
            color: themeColors.textPrimary,
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            {filterOptions.find(f => f.id === selectedFilter)?.icon} {filterOptions.find(f => f.id === selectedFilter)?.label}
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: colors.black,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 15,
              flexDirection: 'row',
              alignItems: 'center',
            }}
            onPress={() => setShowFilterModal(true)}
          >
            <Text style={{
              color: colors.primaryYellow,
              fontSize: 12,
              fontWeight: 'bold',
              marginRight: 5,
            }}>
              Filtrar
            </Text>
            <Text style={{ color: colors.primaryYellow, fontSize: 14 }}>🔍</Text>
          </TouchableOpacity>
        </View>

        {/* Lista de beneficios */}
        <ScrollView 
          showsVerticalScrollIndicator={false}
          style={{ flex: 1 }}
        >
          {diasRestantes === 0 ? (
            /* Mensaje cuando la cuota está vencida */
            <View style={[
              commonStyles.promoCard, 
              { 
                height: height > 700 ? 200 : 150, 
                padding: 15,
                backgroundColor: colors.error,
                justifyContent: 'center',
                alignItems: 'center'
              }
            ]}>
              <Text style={{ 
                color: colors.white, 
                fontWeight: 'bold', 
                fontSize: 16,
                textAlign: 'center',
                marginBottom: 10
              }}>
                ⚠️ Cuota Vencida
              </Text>
              <Text style={{ 
                color: colors.white, 
                fontSize: 14,
                textAlign: 'center',
                lineHeight: 20
              }}>
                Para acceder a los beneficios debes tener la cuota al día
              </Text>
            </View>
          ) : (
            /* Lista de beneficios cuando la cuota está al día */
            <>
              {filteredBenefits.map((benefit) => {
                const redeemedBenefit = getRedeemedBenefit(benefit.id);
                return (
                  <BenefitCard
                    key={benefit.id}
                    benefitId={benefit.id}
                    title={benefit.title}
                    validFrom={benefit.validFrom}
                    validTo={benefit.validTo}
                    image={benefit.image}
                    pointsRequired={benefit.pointsRequired}
                    pointsToUse={benefit.pointsToUse}
                    isFree={benefit.isFree}
                    isUnlocked={benefit.isUnlocked}
                    userPoints={userPoints}
                    isRedeemed={isBenefitRedeemed(benefit.id)}
                    redeemedAt={redeemedBenefit?.redeemedAt}
                    onPress={() => handleBenefitPress(benefit)}
                  />
                );
              })}
              
              {filteredBenefits.length === 0 && (
                <View style={[commonStyles.promoCard, { padding: 20, alignItems: 'center' }]}>
                  <Text style={{ color: colors.darkGray, fontSize: 16, textAlign: 'center' }}>
                    🔍 No se encontraron beneficios con este filtro
                  </Text>
                </View>
              )}
            </>
          )}
          
        </ScrollView>
      </View>
      
      {/* Footer de navegación */}
      <Footer />
      
      {/* Modal de filtros */}
      <Modal
        visible={showFilterModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowFilterModal(false)}
      >
        <View style={{
          flex: 1,
          backgroundColor: 'rgba(0,0,0,0.5)',
          justifyContent: 'center',
          alignItems: 'center',
          paddingHorizontal: 20,
        }}>
          <View style={{
            backgroundColor: colors.primaryYellow,
            borderRadius: 15,
            padding: 20,
            width: '100%',
            maxHeight: height * 0.7,
          }}>
            <Text style={{
              color: colors.black,
              fontSize: 20,
              fontWeight: 'bold',
              textAlign: 'center',
              marginBottom: 20,
            }}>
              🔍 Filtrar Beneficios
            </Text>
            
            <ScrollView showsVerticalScrollIndicator={false}>
              {filterOptions.map((option) => (
                <TouchableOpacity
                  key={option.id}
                  style={{
                    backgroundColor: selectedFilter === option.id ? colors.black : colors.white,
                    padding: 15,
                    borderRadius: 10,
                    marginBottom: 10,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                  onPress={() => applyFilter(option.id)}
                >
                  <Text style={{ fontSize: 20, marginRight: 10 }}>{option.icon}</Text>
                  <Text style={{
                    color: selectedFilter === option.id ? colors.primaryYellow : colors.black,
                    fontSize: 16,
                    fontWeight: selectedFilter === option.id ? 'bold' : 'normal',
                  }}>
                    {option.label}
                  </Text>
                  {selectedFilter === option.id && (
                    <Text style={{ color: colors.primaryYellow, marginLeft: 'auto', fontSize: 16 }}>✓</Text>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
            
            <TouchableOpacity
              style={{
                backgroundColor: colors.black,
                padding: 15,
                borderRadius: 25,
                alignItems: 'center',
                marginTop: 15,
              }}
              onPress={() => setShowFilterModal(false)}
            >
              <Text style={{
                color: colors.primaryYellow,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cerrar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaWrapper>
  );
};

export default BenefitsScreen;
