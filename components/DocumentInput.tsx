import React from 'react';
import { TextInput } from 'react-native-paper';
import { KeyboardTypeOptions } from 'react-native';

interface DocumentInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  maxLength?: number;
  error?: boolean;
  disabled?: boolean;
  style?: any;
  suffix?: string;
}

const DocumentInput: React.FC<DocumentInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  maxLength = 8,
  error = false,
  disabled = false,
  style,
  suffix,
}) => {
  const handleTextChange = (text: string) => {
    // Solo permitir números
    const numericText = text.replace(/[^0-9]/g, '');
    onChangeText(numericText);
  };

  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={handleTextChange}
      placeholder={placeholder}
      keyboardType="numeric"
      maxLength={maxLength}
      error={error}
      disabled={disabled}
      style={style}
      mode="outlined"
      right={suffix ? <TextInput.Affix text={suffix} /> : undefined}
    />
  );
};

export default DocumentInput;
