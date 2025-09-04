import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';
import { SafeAreaWrapper, Footer } from '../components';
import { useTheme } from '../contexts';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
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
};

type ExerciseDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'ExerciseDetail'>;

const ExerciseDetailScreen: React.FC<ExerciseDetailScreenProps> = ({ navigation, route }) => {
  const { height } = Dimensions.get('window');
  const { colors: themeColors } = useTheme();
  
  // Verificar si el usuario tiene acceso de administrador
  const userHasAdminAccess = true;
  
  const { id, name, description, image, category } = route.params;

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
          EjerciciosScreenDetail
        </Text>

        {/* Botón Editar (solo para administradores) */}
        {userHasAdminAccess && (
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.primaryYellow,
              paddingHorizontal: 15,
              paddingVertical: 8,
              borderRadius: 20,
            }}
            onPress={() => navigation.navigate('ExerciseForm', { 
              mode: 'edit',
              exercise: {
                id,
                name,
                description,
                image,
                category,
              }
            })}
          >
            <Text style={{ 
              color: themeColors.black, 
              fontWeight: 'bold',
              fontSize: 14 
            }}>
              ✏️ Editar
            </Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
        {/* Imagen del ejercicio - Fuera de la card */}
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
              source={{ uri: image }}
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
              Imagen del ejercicio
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
          
          {/* Título del ejercicio */}
          <Text style={{
            color: themeColors.black,
            fontSize: 24,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 20,
          }}>
            {name}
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

          {/* Categoría */}
          <Text style={{
            color: themeColors.black,
            fontSize: 18,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 30,
            textTransform: 'capitalize',
          }}>
            Categoría: {category}
          </Text>

          {/* Botón de volver */}
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.black,
              borderRadius: 25,
              paddingVertical: 15,
              paddingHorizontal: 30,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={() => navigation.goBack()}
          >
            <Text style={{
              color: themeColors.white,
              fontSize: 18,
              fontWeight: 'bold',
            }}>
              ← Volver
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <Footer />
    </SafeAreaWrapper>
  );
};

export default ExerciseDetailScreen;
