import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Dimensions,
  Modal,
  Alert,
} from 'react-native';
import { SafeAreaWrapper, Footer } from '../components';
import { useTheme, useNavigation } from '../contexts';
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

type ExercisesScreenProps = NativeStackScreenProps<RootStackParamList, 'Exercises'>;

interface Exercise {
  id: string;
  name: string;
  description: string;
  image?: string;
  category: string;
}

const ExercisesScreen: React.FC<ExercisesScreenProps> = ({ navigation }) => {
  const { height } = Dimensions.get('window');
  const { colors: themeColors } = useTheme();
  const { setActiveTab } = useNavigation();
  
  // Verificar si el usuario tiene acceso de administrador
  const [userHasAdminAccess, setUserHasAdminAccess] = useState<boolean>(true);
  
  // Estados para el filtro
  const [showFilterModal, setShowFilterModal] = useState<boolean>(false);
  const [selectedFilter, setSelectedFilter] = useState<string>('todos');
  const [filteredExercises, setFilteredExercises] = useState<Exercise[]>([]);

  // Datos de ejemplo de ejercicios
  const exercises: Exercise[] = [
    {
      id: '1',
      name: 'Remo 3 apoyos',
      description: 'Ejercicio de espalda que se realiza con apoyo de una mano y rodilla en el banco, trabajando un lado a la vez.',
      category: 'espalda',
    },
    {
      id: '2',
      name: 'Press Plano',
      description: 'Ejercicio básico de pecho que se realiza en banco plano con barra o mancuernas.',
      category: 'pecho',
    },
    {
      id: '3',
      name: 'Sentadilla',
      description: 'Ejercicio fundamental para piernas que trabaja cuádriceps, glúteos y core.',
      category: 'piernas',
    },
  ];

  React.useEffect(() => {
    setActiveTab('weight');
    applyFilter(selectedFilter);
  }, [selectedFilter]);

  // Opciones de filtro
  const filterOptions = [
    { id: 'todos', label: 'Todos los ejercicios', icon: '💪' },
    { id: 'pecho', label: 'Pecho', icon: '🏋️‍♂️' },
    { id: 'espalda', label: 'Espalda', icon: '🤸‍♂️' },
    { id: 'piernas', label: 'Piernas', icon: '🦵' },
    { id: 'brazos', label: 'Brazos', icon: '💪' },
    { id: 'hombros', label: 'Hombros', icon: '🤲' },
    { id: 'core', label: 'Core', icon: '🎯' },
  ];

  // Función para aplicar filtros
  const applyFilter = (filter: string) => {
    let filtered = [...exercises];
    
    if (filter !== 'todos') {
      filtered = exercises.filter(exercise => exercise.category === filter);
    }
    
    setFilteredExercises(filtered);
  };

  const selectFilter = (filter: string) => {
    setSelectedFilter(filter);
    setShowFilterModal(false);
  };

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('ExerciseDetail', {
      id: exercise.id,
      name: exercise.name,
      description: exercise.description,
      image: exercise.image,
      category: exercise.category,
    });
  };

  const ExerciseCard: React.FC<{ exercise: Exercise }> = ({ exercise }) => (
    <TouchableOpacity
      style={{
        backgroundColor: themeColors.lightGray,
        borderRadius: 15,
        padding: 15,
        marginBottom: 15,
        borderWidth: 2,
        borderColor: themeColors.primaryYellow,
      }}
      onPress={() => handleExercisePress(exercise)}
    >
      {/* Imagen del ejercicio */}
      <View
        style={{
          backgroundColor: themeColors.white,
          borderRadius: 10,
          height: 120,
          marginBottom: 10,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text style={{ color: themeColors.darkGray, fontSize: 14 }}>
          Imagen del ejercicio
        </Text>
      </View>

      {/* Nombre del ejercicio */}
      <Text
        style={{
          color: themeColors.textPrimary,
          fontSize: 16,
          fontWeight: 'bold',
          textAlign: 'center',
        }}
      >
        {exercise.name}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaWrapper style={{ flex: 1, backgroundColor: themeColors.background }}>
      <View style={{
        backgroundColor: themeColors.cardBackground,
        borderRadius: 20,
        borderWidth: 3,
        borderColor: themeColors.primaryYellow,
        margin: 10,
        flex: 1,
        padding: 20,
      }}>
        
        {/* Header */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <Text style={{
            color: themeColors.textPrimary,
            fontSize: 22,
            fontWeight: 'bold',
          }}>
            Ejercicios
          </Text>

          <TouchableOpacity
            style={{
              backgroundColor: themeColors.primaryYellow,
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 15,
              flexDirection: 'row',
              alignItems: 'center',
            }}
            onPress={() => setShowFilterModal(true)}
          >
            <Text style={{
              color: themeColors.black,
              fontSize: 12,
              fontWeight: 'bold',
              marginRight: 5,
            }}>
              🔍
            </Text>
            <Text style={{
              color: themeColors.black,
              fontSize: 12,
              fontWeight: 'bold',
            }}>
              Filtrar
            </Text>
          </TouchableOpacity>
        </View>

        {/* Botón Agregar Nuevo Ejercicio (solo para administradores) */}
        {userHasAdminAccess && (
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.success,
              paddingHorizontal: 20,
              paddingVertical: 12,
              borderRadius: 25,
              alignItems: 'center',
              marginBottom: 15,
              flexDirection: 'row',
              justifyContent: 'center',
            }}
            onPress={() => navigation.navigate('ExerciseForm', { mode: 'create' })}
          >
            <Text style={{ 
              color: themeColors.white, 
              fontWeight: 'bold',
              fontSize: 16,
              marginRight: 8,
            }}>
              ➕ Agregar Nuevo Ejercicio
            </Text>
          </TouchableOpacity>
        )}

        {/* Filtro actual */}
        <Text style={{
          color: themeColors.textPrimary,
          fontSize: 14,
          marginBottom: 15,
          fontWeight: '600',
        }}>
          {filterOptions.find(f => f.id === selectedFilter)?.icon} {filterOptions.find(f => f.id === selectedFilter)?.label}
        </Text>

        {/* Lista de ejercicios */}
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {filteredExercises.map((exercise) => (
            <ExerciseCard key={exercise.id} exercise={exercise} />
          ))}
        </ScrollView>

        {/* Modal de filtros */}
        <Modal
          visible={showFilterModal}
          transparent={true}
          animationType="slide"
          onRequestClose={() => setShowFilterModal(false)}
        >
          <View style={{
            flex: 1,
            backgroundColor: 'rgba(0,0,0,0.5)',
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <View style={{
              backgroundColor: themeColors.cardBackground,
              borderRadius: 20,
              padding: 20,
              width: '80%',
              maxHeight: '70%',
            }}>
              <Text style={{
                color: themeColors.textPrimary,
                fontSize: 18,
                fontWeight: 'bold',
                marginBottom: 20,
                textAlign: 'center',
              }}>
                Filtrar Ejercicios
              </Text>
              
              <ScrollView>
                {filterOptions.map((option) => (
                  <TouchableOpacity
                    key={option.id}
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      paddingVertical: 15,
                      paddingHorizontal: 10,
                      borderBottomWidth: 1,
                      borderBottomColor: themeColors.lightGray,
                    }}
                    onPress={() => selectFilter(option.id)}
                  >
                    <Text style={{ fontSize: 20, marginRight: 15 }}>
                      {option.icon}
                    </Text>
                    <Text style={{
                      color: themeColors.textPrimary,
                      fontSize: 16,
                      flex: 1,
                    }}>
                      {option.label}
                    </Text>
                    {selectedFilter === option.id && (
                      <Text style={{
                        color: themeColors.primaryYellow,
                        fontSize: 18,
                      }}>
                        ✓
                      </Text>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
              
              <TouchableOpacity
                style={{
                  backgroundColor: themeColors.primaryYellow,
                  paddingVertical: 15,
                  borderRadius: 25,
                  alignItems: 'center',
                  marginTop: 20,
                }}
                onPress={() => setShowFilterModal(false)}
              >
                <Text style={{
                  color: themeColors.black,
                  fontSize: 16,
                  fontWeight: 'bold',
                }}>
                  Cerrar
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </Modal>
      </View>

      <Footer />
    </SafeAreaWrapper>
  );
};

export default ExercisesScreen;
