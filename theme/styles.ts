import { StyleSheet, Dimensions } from 'react-native';
import { colors } from './colors';

const { width, height } = Dimensions.get('window');

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  card: {
    backgroundColor: colors.black,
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
    color: colors.white,
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: width > 350 ? 18 : 16,
    fontWeight: '600',
    color: colors.white,
    marginBottom: 10,
  },
  text: {
    fontSize: width > 350 ? 16 : 14,
    color: colors.white,
  },
  input: {
    backgroundColor: colors.lightGray,
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 15,
    fontSize: width > 350 ? 16 : 14,
    marginBottom: 20,
    color: colors.black,
    minHeight: 50,
  },
  button: {
    backgroundColor: colors.primaryBlue,
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 30,
    alignItems: 'center',
    marginTop: 20,
    minHeight: 50,
  },
  buttonText: {
    color: colors.white,
    fontSize: width > 350 ? 16 : 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  logo: {
    alignSelf: 'center',
    marginBottom: 30,
  },
  yellowBanner: {
    backgroundColor: colors.primaryYellow,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 20,
    marginBottom: 20,
  },
  yellowBannerText: {
    color: colors.black,
    fontSize: width > 350 ? 16 : 14,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  promoCard: {
    backgroundColor: colors.lightGray,
    borderRadius: 10,
    marginTop: 20,
    flex: 1,
    minHeight: 150,
  },
  welcomeText: {
    fontSize: width > 350 ? 18 : 16,
    color: colors.white,
    marginBottom: 5,
  },
  nameText: {
    fontSize: width > 350 ? 22 : 18,
    color: colors.white,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  separator: {
    height: 1,
    backgroundColor: colors.white,
    marginBottom: 10,
    alignSelf: 'stretch',
  }
});
