import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SafeAreaWrapper, Footer } from '../components';
import { useTheme } from '../contexts';
import { createThemeStyles } from '../theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import * as ImagePicker from 'expo-image-picker';
import { AntDesign } from '@expo/vector-icons';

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

type ExerciseFormScreenProps = NativeStackScreenProps<RootStackParamList, 'ExerciseForm'>;

const ExerciseFormScreen: React.FC<ExerciseFormScreenProps> = ({ navigation, route }) => {
  const { colors: themeColors } = useTheme();
  const styles = createThemeStyles(themeColors);
  const { mode, exercise } = route.params;
  
  // Estados del formulario
  const [exerciseName, setExerciseName] = useState(exercise?.name || '');
  const [exerciseDescription, setExerciseDescription] = useState(exercise?.description || '');
  const [selectedImage, setSelectedImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [loading, setLoading] = useState(false);

  const isEditMode = mode === 'edit';

  const pickImage = async () => {
    setLoading(true);
    try {
      // Pedir permisos para acceder a la galería
      const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      if (permissionResult.granted === false) {
        Alert.alert("Permisos requeridos", "Necesitas dar permisos para acceder a la galería de fotos.");
        setLoading(false);
        return;
      }

      // Abrir la galería de fotos
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images',
        allowsEditing: false,
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const selectedFile = result.assets[0];
        setSelectedImage(selectedFile);
      }
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "No se pudo seleccionar la imagen");
    } finally {
      setLoading(false);
    }
  };

  const handleSave = () => {
    // Validaciones
    if (!exerciseName.trim()) {
      Alert.alert('Error', 'El nombre del ejercicio es obligatorio');
      return;
    }
    
    if (!exerciseDescription.trim()) {
      Alert.alert('Error', 'La descripción del ejercicio es obligatoria');
      return;
    }

    // Aquí iría la lógica para guardar/actualizar el ejercicio
    const exerciseData = {
      id: exercise?.id || Date.now().toString(),
      name: exerciseName.trim(),
      description: exerciseDescription.trim(),
      image: selectedImage?.uri || exercise?.image,
      category: exercise?.category || 'general',
    };

    Alert.alert(
      'Éxito',
      `Ejercicio ${isEditMode ? 'actualizado' : 'creado'} correctamente`,
      [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const handleCancel = () => {
    Alert.alert(
      'Cancelar',
      '¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados.',
      [
        { text: 'No', style: 'cancel' },
        { text: 'Sí', onPress: () => navigation.goBack() },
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
          EjerciciosAlta
        </Text>
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
        <View style={{
          margin: 20,
          backgroundColor: themeColors.cardBackground,
          borderRadius: 20,
          borderWidth: 3,
          borderColor: themeColors.primaryYellow,
          padding: 20,
        }}>
          
          {/* Campo Nombre del Ejercicio */}
          <View style={{ marginBottom: 20 }}>
            <TextInput
              style={{
                backgroundColor: themeColors.lightGray,
                borderRadius: 25,
                paddingHorizontal: 20,
                paddingVertical: 15,
                fontSize: 16,
                color: themeColors.textPrimary,
              }}
              placeholder="Nombre del Ejercicio"
              placeholderTextColor={themeColors.darkGray}
              value={exerciseName}
              onChangeText={setExerciseName}
            />
          </View>

          {/* Campo Descripción del Ejercicio */}
          <View style={{ marginBottom: 20 }}>
            <TextInput
              style={{
                backgroundColor: themeColors.lightGray,
                borderRadius: 25,
                paddingHorizontal: 20,
                paddingVertical: 15,
                fontSize: 16,
                color: themeColors.textPrimary,
                minHeight: 100,
                textAlignVertical: 'top',
              }}
              placeholder="Descripción del Ejercicio"
              placeholderTextColor={themeColors.darkGray}
              value={exerciseDescription}
              onChangeText={setExerciseDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Botón Foto del Ejercicio */}
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.lightGray,
              borderRadius: 25,
              paddingHorizontal: 20,
              paddingVertical: 15,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 40,
            }}
            onPress={pickImage}
            disabled={loading}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
              <AntDesign 
                name="camera" 
                size={20} 
                color={themeColors.textPrimary} 
                style={{ marginRight: 10 }}
              />
              <Text style={{
                fontSize: 16,
                color: themeColors.textPrimary,
                flex: 1,
              }}>
                {selectedImage ? 'Imagen seleccionada' : 'Foto del Ejercicio'}
              </Text>
            </View>
            {loading && (
              <ActivityIndicator size="small" color={themeColors.black} />
            )}
          </TouchableOpacity>

          {/* Botones de acción */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: 15,
          }}>
            {/* Botón Cancelar */}
            <TouchableOpacity
              style={{
                backgroundColor: themeColors.error,
                borderRadius: 25,
                paddingVertical: 15,
                flex: 1,
                alignItems: 'center',
              }}
              onPress={handleCancel}
            >
              <Text style={{
                color: themeColors.white,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Cancelar
              </Text>
            </TouchableOpacity>

            {/* Botón Guardar */}
            <TouchableOpacity
              style={{
                backgroundColor: themeColors.primaryYellow,
                borderRadius: 25,
                paddingVertical: 15,
                flex: 1,
                alignItems: 'center',
              }}
              onPress={handleSave}
            >
              <Text style={{
                color: themeColors.black,
                fontSize: 16,
                fontWeight: 'bold',
              }}>
                Guardar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <Footer />
    </SafeAreaWrapper>
  );
};

export default ExerciseFormScreen;
