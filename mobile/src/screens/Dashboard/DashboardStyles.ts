
import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F7F8FA',
    paddingHorizontal: 16,
    paddingTop: 12,
  },

  header: {
    backgroundColor: '#171717',
    paddingHorizontal: 24,
    paddingTop: 55,
    paddingBottom: 22,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  brand: {
    color: '#FFCC00',
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  headerSubtitle: {
    color: '#FFFFFF',
    fontSize: 9,
    letterSpacing: 2,
    marginTop: 5,
  },

  adminIcon: {
    width: 43,
    height: 43,
    borderRadius: 25,
    backgroundColor: '#FFCC00',
    alignItems: 'center',
    justifyContent: 'center',
  },

  adminIconText: {
    color: '#171717',
    fontSize: 19,
    fontWeight: '900',
  },

  scrollContent: {
    padding: 22,
    paddingBottom: 35,
  },

  welcomeSection: {
    marginTop: 12,
    marginBottom: 25,
  },

  welcomeLabel: {
    color: '#A17D00',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2,
    marginBottom: 13,
  },

  welcomeTitle: {
    color: '#555555',
    fontSize: 19,
  },

  userName: {
    color: '#171717',
    fontSize: 29,
    fontWeight: '900',
    marginTop: 3,
  },

  welcomeDescription: {
    color: '#888888',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
  },

  accountCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 13,
    padding: 18,
    marginBottom: 28,
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  sectionTitle: {
    color: '#555555',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 17,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    minHeight: 35,
  },

  infoLabel: {
    color: '#999999',
    fontSize: 12,
  },

  infoValue: {
    color: '#222222',
    fontSize: 12,
    fontWeight: '700',
    maxWidth: '65%',
  },

  infoDivider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 8,
  },

  roleBadge: {
    backgroundColor: '#FFF4C2',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 5,
  },

  roleText: {
    color: '#806000',
    fontSize: 10,
    fontWeight: '900',
  },

  moduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 11,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EEEEEE',
  },

  moduleIcon: {
    fontSize: 26,
    marginRight: 15,
  },

  moduleContent: {
    flex: 1,
  },

  moduleTitle: {
    color: '#222222',
    fontSize: 14,
    fontWeight: '800',
  },

  moduleDescription: {
    color: '#999999',
    fontSize: 11,
    marginTop: 5,
  },

  moduleArrow: {
    color: '#A17D00',
    fontSize: 27,
  },

  logoutButton: {
    backgroundColor: '#171717',
    height: 53,
    borderRadius: 9,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },

  logoutText: {
    color: '#FFCC00',
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.5,
  },

  footer: {
    textAlign: 'center',
    color: '#AAAAAA',
    fontSize: 10,
    marginTop: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    padding: 16,
    marginBottom: 16,
    width: '100%',
},



});

export default styles;
