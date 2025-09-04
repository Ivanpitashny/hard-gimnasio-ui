import { StyleSheet } from 'react-native';

export const inputStyles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  documentContainer: {
    marginBottom: 20,
  },
  passwordContainer: {
    marginBottom: 20,
  },
  formContainer: {
    width: '100%',
    padding: 25,
    borderRadius: 20,
  },
  inputField: {
    backgroundColor: 'transparent',
  },
  labelStyle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export const loginStyles = StyleSheet.create({
  mainContainer: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  cardContainer: {
    borderRadius: 20,
    padding: 30,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
    width: '100%',
  },
  logoImageContainer: {
    width: 200,
    height: 200,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
    borderWidth: 3,
  },
  logoImage: {
    width: '90%',
    height: '90%',
    borderRadius: 15,
  },
  titleText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 40,
  },
  loginButton: {
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 10,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export const changePasswordStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    borderBottomWidth: 3,
    paddingHorizontal: 20,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  backButton: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backButtonText: {
    fontWeight: 'bold',
    fontSize: 14,
  },
  contentContainer: {
    margin: 20,
    borderRadius: 20,
    borderWidth: 3,
    padding: 20,
  },
  instructionsContainer: {
    borderRadius: 15,
    padding: 15,
    marginBottom: 30,
  },
  instructionsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  instructionsText: {
    fontSize: 14,
    lineHeight: 20,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  strengthContainer: {
    borderRadius: 10,
    padding: 12,
    marginBottom: 20,
  },
  strengthTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 5,
  },
  strengthBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  strengthBarBackground: {
    flex: 1,
    height: 6,
    borderRadius: 3,
    marginRight: 10,
  },
  strengthBarFill: {
    height: '100%',
    borderRadius: 3,
  },
  strengthText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
    marginTop: 10,
    textAlign: 'center',
  },
  button: {
    borderRadius: 25,
    paddingVertical: 15,
    flex: 1,
    alignItems: 'center',
    textAlign: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
