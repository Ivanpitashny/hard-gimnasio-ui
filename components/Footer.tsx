import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import { useNavigation, TabType } from '../contexts/NavigationContext';
// If TabType is not defined as a union including 'weight', update its definition in NavigationContext.tsx:
// export type TabType = 'home' | 'benefits' | 'profile' | 'weight';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation as useReactNavigation } from '@react-navigation/native';
import type { NavigationProp } from '@react-navigation/native';
import { ImageSourcePropType } from 'react-native';
import AntDesign from '@expo/vector-icons/AntDesign';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';


type RootStackParamList = {
  Login: undefined;
  Home: undefined;
  Benefits: undefined;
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
  Exercises: undefined;
  ExerciseDetail: {
    id: string;
    name: string;
    description: string;
    image?: string;
    category: string;
  };
  ExerciseForm: {
    mode: 'create' | 'edit';
    exercise?: {
      id: string;
      name: string;
      description: string;
      image?: string;
      category: string;
    };
  };
  Profile: undefined;
};

const Footer: React.FC = () => {
  const { activeTab, setActiveTab } = useNavigation();
  const { colors } = useTheme();
  const navigation = useReactNavigation<NavigationProp<RootStackParamList>>();

  const handleTabPress = (tab: TabType) => {
    setActiveTab(tab);
    
    // Navegar a la pantalla correspondiente
    switch (tab) {
      case 'home':
        navigation.navigate('Home');
        break;
      case 'benefits':
        navigation.navigate('Benefits');
        break;
      case 'weight':
        navigation.navigate('Exercises');
        break;
      case 'profile':
        navigation.navigate('Profile');
        break;
    }
  };

  // Iconos minimalistas usando caracteres Unicode
  const getTabIcon = (tab: TabType, isActive: boolean) => {
    const iconColor = isActive ? colors.primaryYellow : colors.textPrimary;
    
    switch (tab) {
      case 'home':
        return <AntDesign name="home" size={24} color={iconColor} />;
      case 'benefits':
        return <AntDesign name="gift" size={24} color={iconColor} />;
      case 'profile':
        return <AntDesign name="user" size={24} color={iconColor} />;
      case 'weight':
        return <MaterialCommunityIcons name="weight-lifter" size={24} color={iconColor} />
      default:
        return '?';
    }
  };

  const TabButton: React.FC<{ tab: TabType; label: string }> = ({ tab, label }) => {
    const isActive = activeTab === tab;
    
    return (
      <TouchableOpacity
        style={{
          flex: 1,
          alignItems: 'center',
          paddingVertical: 12,
        }}
        onPress={() => handleTabPress(tab)}
      >
        <Text style={{ 
          fontSize: 24, 
          marginBottom: 4,
          color: isActive ? colors.primaryYellow : colors.textPrimary,
          opacity: isActive ? 1 : 0.6 
        }}>
          {getTabIcon(tab, isActive)}
        </Text>
        <Text style={{ 
          color: isActive ? colors.primaryYellow : colors.textPrimary, 
          fontSize: 12,
          opacity: isActive ? 1 : 0.6,
          fontWeight: isActive ? 'bold' : 'normal'
        }}>
          {label}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={{
      flexDirection: 'row',
      backgroundColor: colors.cardBackground,
      paddingBottom: 20,
      paddingTop: 10,
      borderTopWidth: 1,
      borderTopColor: colors.primaryYellow,
    }}>
      <TabButton tab="home" label="Inicio" />
      <TabButton tab="benefits" label="Beneficios" />
      <TabButton tab="weight" label="Ejercicios" />
      <TabButton tab="profile" label="Perfil" />
    </View>
  );
};

export default Footer;
