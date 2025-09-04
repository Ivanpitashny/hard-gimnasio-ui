import React, { useState } from 'react';
import { TextInput } from 'react-native-paper';

interface PasswordInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  error?: boolean;
  disabled?: boolean;
  style?: any;
}

const PasswordInput: React.FC<PasswordInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  error = false,
  disabled = false,
  style,
}) => {
  const [secureTextEntry, setSecureTextEntry] = useState(true);

  const toggleSecureEntry = () => {
    setSecureTextEntry(!secureTextEntry);
  };

  return (
    <TextInput
      label={label}
      value={value}
      onChangeText={onChangeText}
      placeholder={placeholder}
      secureTextEntry={secureTextEntry}
      error={error}
      disabled={disabled}
      style={style}
      right={
        <TextInput.Icon
          icon={secureTextEntry ? "eye" : "eye-off"}
          onPress={toggleSecureEntry}
        />
      }
      mode="outlined"
    />
  );
};

export default PasswordInput;
