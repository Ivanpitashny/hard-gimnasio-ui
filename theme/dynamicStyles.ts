import { StyleSheet, Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

// Función para crear estilos dinámicos basados en el tema
export const createThemeStyles = (colors: any) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.cardBackground,
    borderRadius: 20,
    padding: width * 0.05,
    margin: 10,
    borderWidth: 3,
    borderColor: colors.primaryYellow,
    flex: 1,
  },
  title: {
    fontSize: width > 350 ? 24 : 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: width > 350 ? 18 : 16,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: 15,
  },
  welcomeText: {
    fontSize: width > 350 ? 18 : 16,
    color: colors.textSecondary,
    marginBottom: 5,
  },
  nameText: {
    fontSize: width > 350 ? 24 : 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  yellowBanner: {
    backgroundColor: colors.primaryYellow,
    borderRadius: 12,
    padding: 15,
    marginBottom: 20,
    alignItems: 'center',
  },
  yellowBannerText: {
    color: colors.black,
    fontSize: width > 350 ? 16 : 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  promoCard: {
    backgroundColor: colors.cardBackground,
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.lightGray,
  },
  separator: {
    height: 2,
    backgroundColor: colors.primaryYellow,
    marginVertical: 15,
    borderRadius: 1,
  },
  input: {
    borderWidth: 2,
    borderColor: colors.primaryYellow,
    borderRadius: 10,
    padding: width * 0.04,
    fontSize: width > 350 ? 16 : 14,
    color: colors.textPrimary,
    backgroundColor: colors.surfaceBackground,
    marginBottom: 15,
  },
  button: {
    backgroundColor: colors.primaryYellow,
    borderRadius: 10,
    padding: width * 0.04,
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: colors.black,
    fontSize: width > 350 ? 18 : 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: colors.primaryYellow,
    borderRadius: 10,
    padding: width * 0.04,
    alignItems: 'center',
    marginVertical: 10,
  },
  secondaryButtonText: {
    color: colors.primaryYellow,
    fontSize: width > 350 ? 18 : 16,
    fontWeight: 'bold',
  },
  linkText: {
    color: colors.primaryYellow,
    fontSize: width > 350 ? 16 : 14,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },
  errorText: {
    color: colors.error,
    fontSize: 14,
    textAlign: 'center',
    marginTop: 10,
  },
});

// Estilos estáticos que no dependen del tema
export const staticStyles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
