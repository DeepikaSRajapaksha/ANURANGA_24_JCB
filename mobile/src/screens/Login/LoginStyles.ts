
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  scrollContent: {
    flexGrow: 1,
  },

  // Top branding section

  banner: {
    backgroundColor: '#171717',
    paddingHorizontal: 26,
    paddingTop: 65,
    paddingBottom: 38,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
  },

  bannerContent: {
    width: '100%',
  },

  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },

  bannerLogo: {
    width: 62,
    height: 62,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },

  brandName: {
    color: '#FFCC00',
    fontSize: 20,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  brandSubtitle: {
    color: '#FFFFFF',
    fontSize: 9,
    letterSpacing: 1.5,
    marginTop: 5,
  },

  bannerLine: {
    width: 55,
    height: 5,
    backgroundColor: '#FFCC00',
    marginTop: 27,
    marginBottom: 22,
    borderRadius: 5,
  },

  bannerHeading: {
    color: '#FFFFFF',
    fontSize: 27,
    fontWeight: '900',
    marginBottom: 12,
  },

  bannerDescription: {
    color: '#C9C9C9',
    fontSize: 13,
    lineHeight: 22,
    maxWidth: 310,
  },

  bannerFooter: {
    marginTop: 24,
    gap: 5,
  },

  bannerFooterText: {
    color: '#FFCC00',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2,
  },

  // Login form

  formSection: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 25,
    paddingTop: 37,
    paddingBottom: 30,
  },

  formWrapper: {
    width: '100%',
    maxWidth: 450,
    alignSelf: 'center',
  },

  // Heading

  heading: {
    marginBottom: 29,
  },

  headingTitle: {
    color: '#171717',
    fontSize: 29,
    fontWeight: '900',
    marginBottom: 9,
  },

  headingDescription: {
    color: '#777777',
    fontSize: 13,
    lineHeight: 20,
  },

  // Error

  errorContainer: {
    backgroundColor: '#FFF0F0',
    borderColor: '#F5C6C6',
    borderWidth: 1,
    borderRadius: 9,
    padding: 13,
    marginBottom: 20,
  },

  errorText: {
    color: '#C62828',
    fontSize: 12,
    lineHeight: 19,
  },

  // Input fields

  inputGroup: {
    marginBottom: 22,
  },

  label: {
    color: '#333333',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.1,
    marginBottom: 11,
  },

  inputWrapper: {
    height: 56,
    borderWidth: 1,
    borderColor: '#E2E2E2',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    backgroundColor: '#FAFAFA',
  },

  inputIcon: {
    fontSize: 17,
    marginRight: 12,
  },

  input: {
    flex: 1,
    height: '100%',
    color: '#171717',
    fontSize: 13,
  },

  passwordToggle: {
    color: '#947500',
    fontSize: 10,
    fontWeight: '900',
    padding: 7,
  },

  // Options

  options: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 0,
    marginBottom: 25,
    flexWrap: 'wrap',
    gap: 10,
  },

  secureLabel: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },

  secureIcon: {
    fontSize: 13,
  },

  rememberText: {
    color: '#777777',
    fontSize: 11,
  },

  forgotPassword: {
    color: '#947500',
    fontSize: 11,
    fontWeight: '800',
  },

  // Login button

  loginButton: {
    height: 57,
    backgroundColor: '#FFCC00',
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 13,
    elevation: 3,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 5,
  },

  loginButtonText: {
    color: '#171717',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 0.8,
  },

  arrow: {
    color: '#171717',
    fontSize: 22,
    fontWeight: 'bold',
  },

  disabledButton: {
    opacity: 0.65,
  },

  // Security card

  securityCard: {
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 10,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 25,
  },

  securityIcon: {
    fontSize: 23,
  },

  securityContent: {
    flex: 1,
  },

  securityTitle: {
    color: '#333333',
    fontSize: 11,
    fontWeight: '900',
    marginBottom: 5,
  },

  securityDescription: {
    color: '#888888',
    fontSize: 10,
    lineHeight: 16,
  },

  // Footer

  footer: {
    alignItems: 'center',
    marginTop: 33,
  },

  footerBrand: {
    color: '#171717',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 8,
  },

  bottomText: {
    color: '#AAAAAA',
    fontSize: 10,
    textAlign: 'center',
  },

});

export default styles;

