import React from 'react';
import { SafeAreaView, StatusBar, Platform, ViewStyle } from 'react-native';
import { useTheme } from '../contexts';

interface SafeAreaWrapperProps {
  children: React.ReactNode;
  style?: ViewStyle;
}

export const SafeAreaWrapper: React.FC<SafeAreaWrapperProps> = ({ children, style }) => {
  const { colors, isDark } = useTheme();

  const statusBarStyle = isDark ? 'light-content' : 'dark-content';
  const statusBarBackgroundColor = colors.background;

  return (
    <>
      <StatusBar 
        barStyle={statusBarStyle}
        backgroundColor={statusBarBackgroundColor}
        translucent={false}
      />
      <SafeAreaView 
        style={[
          { 
            flex: 1, 
            backgroundColor: colors.background,
            // En Android, asegurar que respete las barras del sistema
            ...(Platform.OS === 'android' && {
              paddingTop: StatusBar.currentHeight || 0,
            }),
          }, 
          style
        ]}
      >
        {children}
      </SafeAreaView>
    </>
  );
};
