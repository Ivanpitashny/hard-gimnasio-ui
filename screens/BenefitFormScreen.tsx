import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Switch,
  ActivityIndicator
} from "react-native";
import { SafeAreaWrapper, Footer } from "../components";
import { useTheme } from "../contexts";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import * as ImagePicker from "expo-image-picker";
import { AntDesign } from '@expo/vector-icons';

type RootStackParamList = {
  Home: undefined;
  Login: undefined;
  Benefits: undefined;
  BenefitForm: {
    mode: "create" | "edit";
    benefit?: {
      id: string;
      title: string;
      description: string;
      pointsRequired: number;
      image?: string;
    };
  };
};

type BenefitFormScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "BenefitForm"
>;

const BenefitFormScreen: React.FC<BenefitFormScreenProps> = ({
  navigation,
  route,
}) => {
  const { colors: themeColors } = useTheme();
  const { mode, benefit } = route.params;

  // Estados del formulario
  const [benefitName, setBenefitName] = useState(benefit?.title || "");
  const [benefitDescription, setBenefitDescription] = useState(
    benefit?.description || ""
  );
  const [pointsRequired, setPointsRequired] = useState(
    benefit?.pointsRequired?.toString() || ""
  );
  const [hasPointsRequired, setHasPointsRequired] = useState(
    benefit ? benefit.pointsRequired > 0 : false
  );
  const [benefitImage, setBenefitImage] = useState(benefit?.image || "");

  const isEditMode = mode === "edit";

  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<ImagePicker.ImagePickerAsset | null>(null);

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
    if (!benefitName.trim()) {
      Alert.alert("Error", "El nombre del beneficio es obligatorio");
      return;
    }

    if (!benefitDescription.trim()) {
      Alert.alert("Error", "La descripción del beneficio es obligatoria");
      return;
    }

    if (
      hasPointsRequired &&
      (!pointsRequired.trim() || parseInt(pointsRequired) <= 0)
    ) {
      Alert.alert(
        "Error",
        "Los puntos requeridos deben ser un número mayor a 0"
      );
      return;
    }

    // Aquí iría la lógica para guardar/actualizar el beneficio
    const benefitData = {
      id: benefit?.id || Date.now().toString(),
      title: benefitName.trim(),
      description: benefitDescription.trim(),
      pointsRequired: hasPointsRequired ? parseInt(pointsRequired) : 0,
      image: benefitImage,
    };

    Alert.alert(
      "Éxito",
      `Beneficio ${isEditMode ? "actualizado" : "creado"} correctamente`,
      [
        {
          text: "OK",
          onPress: () => navigation.goBack(),
        },
      ]
    );
  };

  const handleCancel = () => {
    Alert.alert(
      "Cancelar",
      "¿Estás seguro de que quieres cancelar? Se perderán los cambios no guardados.",
      [
        { text: "No", style: "cancel" },
        { text: "Sí", onPress: () => navigation.goBack() },
      ]
    );
  };

  const handleImageUpload = () => {
    // Aquí iría la lógica para seleccionar una imagen
    Alert.alert("Funcionalidad", "Selección de imagen próximamente");
  };

  return (
    <SafeAreaWrapper
      style={{ flex: 1, backgroundColor: themeColors.background }}
    >
      {/* Header */}
      <View
        style={{
          backgroundColor: themeColors.cardBackground,
          borderBottomWidth: 3,
          borderBottomColor: themeColors.primaryYellow,
          paddingHorizontal: 20,
          paddingVertical: 15,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Text
          style={{
            color: themeColors.textPrimary,
            fontSize: 18,
            fontWeight: "bold",
          }}
        >
          {isEditMode ? "BeneficiosScreenAlta" : "BeneficiosScreenModifica"}
        </Text>
      </View>

      <ScrollView style={{ flex: 1, backgroundColor: themeColors.black }}>
        <View
          style={{
            margin: 20,
            backgroundColor: themeColors.cardBackground,
            borderRadius: 20,
            borderWidth: 3,
            borderColor: themeColors.primaryYellow,
            padding: 20,
          }}
        >
          {/* Campo Nombre del Beneficio */}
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
              placeholder="Nombre del Beneficio"
              placeholderTextColor={themeColors.textPrimary}
              value={benefitName}
              onChangeText={setBenefitName}
            />
          </View>

          {/* Campo Descripción del Beneficio */}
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
                textAlignVertical: "top",
              }}
              placeholder="Descripción del Beneficio"
              placeholderTextColor={themeColors.textPrimary}
              value={benefitDescription}
              onChangeText={setBenefitDescription}
              multiline
              numberOfLines={4}
            />
          </View>

          {/* Switch Puntos requeridos */}
          <View
            style={{
              backgroundColor: themeColors.lightGray,
              borderRadius: 25,
              paddingHorizontal: 20,
              paddingVertical: 15,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 20,
            }}
          >
            <Text
              style={{
                fontSize: 16,
                color: themeColors.textPrimary,
              }}
            >
              Puntos requeridos
            </Text>
            <Switch
              value={hasPointsRequired}
              onValueChange={setHasPointsRequired}
              trackColor={{
                false: themeColors.darkGray,
                true: themeColors.success,
              }}
              thumbColor={
                hasPointsRequired ? themeColors.white : themeColors.lightGray
              }
            />
          </View>

          {/* Campo Puntos requeridos (solo si está habilitado) */}
          {hasPointsRequired && (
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
                placeholder="Puntos requeridos"
                placeholderTextColor={themeColors.darkGray}
                value={pointsRequired}
                onChangeText={setPointsRequired}
                keyboardType="numeric"
              />
            </View>
          )}

          {/* Botón Foto del Beneficio */}
          <TouchableOpacity
            style={{
              backgroundColor: themeColors.lightGray,
              borderRadius: 25,
              paddingHorizontal: 20,
              paddingVertical: 15,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 40,
            }}
            onPress={pickImage}
            disabled={loading}
          >
            <View style={{ flexDirection: "row", alignItems: "center", flex: 1 }}>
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
                {selectedImage ? 'Imagen seleccionada' : 'Foto del Beneficio'}
              </Text>
            </View>
            {loading && (
              <ActivityIndicator size="small" color={themeColors.black} />
            )}
          </TouchableOpacity>


          {/* Botones de acción */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              gap: 15,
            }}
          >
            {/* Botón Cancelar */}
            <TouchableOpacity
              style={{
                backgroundColor: themeColors.error,
                borderRadius: 25,
                paddingVertical: 15,
                flex: 1,
                alignItems: "center",
              }}
              onPress={handleCancel}
            >
              <Text
                style={{
                  color: themeColors.white,
                  fontSize: 16,
                  fontWeight: "bold",
                }}
              >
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
                alignItems: "center",
              }}
              onPress={handleSave}
            >
              <Text
                style={{
                  color: themeColors.black,
                  fontSize: 16,
                  fontWeight: "bold",
                }}
              >
                Guardar
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaWrapper>
  );
};

export default BenefitFormScreen;
