import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import HomeScreen from '../screens/HomeScreen';
import BenefitsScreen from '../screens/BenefitsScreen';
import BenefitDetailScreen from '../screens/BenefitDetailScreen';
import BenefitFormScreen from '../screens/BenefitFormScreen';
import ExercisesScreen from '../screens/ExercisesScreen';
import ExerciseDetailScreen from '../screens/ExerciseDetailScreen';
import ExerciseFormScreen from '../screens/ExerciseFormScreen';
import ProfileScreen from '../screens/ProfileScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import { ImageSourcePropType } from 'react-native';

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
  ChangePassword: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Login"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} 
          options={{
            gestureEnabled: false, // Evita que puedan volver deslizando
          }}
        />
        <Stack.Screen name="Benefits" component={BenefitsScreen} />
        <Stack.Screen name="BenefitDetail" component={BenefitDetailScreen} />
        <Stack.Screen name="BenefitForm" component={BenefitFormScreen} />
        <Stack.Screen name="Exercises" component={ExercisesScreen} />
        <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
        <Stack.Screen name="ExerciseForm" component={ExerciseFormScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
        <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default AppNavigation;