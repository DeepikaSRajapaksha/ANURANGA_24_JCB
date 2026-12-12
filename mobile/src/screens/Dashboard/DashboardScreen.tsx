
import React, { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import { logoutUser } from '../../services/authService';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F8' },
  header: {
    backgroundColor: '#172A3A',
    paddingHorizontal: 24,
    paddingTop: 18,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: { color: '#FFFFFF', fontSize: 20, fontWeight: '700' },
  headerSubtitle: { color: '#B9C6D0', fontSize: 11, marginTop: 4, letterSpacing: 1 },
  adminIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E8A23A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  adminIconText: { color: '#172A3A', fontSize: 18, fontWeight: '700' },
  scrollContent: { padding: 20, paddingBottom: 32 },
  welcomeSection: { marginBottom: 24 },
  welcomeLabel: { color: '#D18B26', fontSize: 12, fontWeight: '700', letterSpacing: 1.2 },
  welcomeTitle: { color: '#172A3A', fontSize: 25, fontWeight: '600', marginTop: 10 },
  userName: { color: '#172A3A', fontSize: 28, fontWeight: '700' },
  welcomeDescription: { color: '#687784', fontSize: 14, lineHeight: 21, marginTop: 8 },
  accountCard: { backgroundColor: '#FFFFFF', borderRadius: 12, padding: 18, marginBottom: 26 },
  sectionTitle: { color: '#52616D', fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 14 },
  infoRow: { minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  infoLabel: { color: '#77838D', fontSize: 14 },
  infoValue: { color: '#172A3A', fontSize: 14, fontWeight: '600', flexShrink: 1, textAlign: 'right', marginLeft: 12 },
  infoDivider: { height: StyleSheet.hairlineWidth, backgroundColor: '#E4E8EB' },
  roleBadge: { backgroundColor: '#FFF1D8', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 5 },
  roleText: { color: '#A96808', fontSize: 11, fontWeight: '700' },
  moduleCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  moduleIcon: { fontSize: 24, marginRight: 14 },
  moduleContent: { flex: 1 },
  moduleTitle: { color: '#172A3A', fontSize: 16, fontWeight: '600' },
  moduleDescription: { color: '#77838D', fontSize: 13, marginTop: 4 },
  moduleArrow: { color: '#A0AAB2', fontSize: 26 },
  logoutButton: {
    backgroundColor: '#B93B3B',
    borderRadius: 10,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  logoutText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700', letterSpacing: 1 },
  footer: { color: '#8A959D', fontSize: 12, textAlign: 'center', marginTop: 22 },
});

type Props = NativeStackScreenProps<
  RootStackParamList,
  'Dashboard'
>;

function DashboardScreen({ navigation, route }: Props) {
  const { user } = route.params;
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoggingOut(true);
              await logoutUser();

              navigation.replace('Login');
            } catch {
              Alert.alert(
                'Logout Error',
                'Unable to complete logout. Please try again.'
              );
            } finally {
              setLoggingOut(false);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      {/* Header */}

      <View style={styles.header}>
        <View>
          
        </View>

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Welcome */}

        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeLabel}>
            ADMINISTRATION
          </Text>

          <Text style={styles.welcomeTitle}>
            Welcome back,
          </Text>

          <Text style={styles.userName}>
            {user.name}!
          </Text>

          <Text style={styles.welcomeDescription}>
            Manage your rental operations from your mobile device.
          </Text>
        </View>

        {/* Account Information */}

        <View style={styles.accountCard}>
          <Text style={styles.sectionTitle}>
            ACCOUNT INFORMATION
          </Text>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Name</Text>
            <Text style={styles.infoValue}>{user.name}</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Email</Text>
            <Text style={styles.infoValue}>{user.email}</Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Role</Text>

            <View style={styles.roleBadge}>
              <Text style={styles.roleText}>
                ADMIN
              </Text>
            </View>
          </View>
        </View>

        {/* Logout */}

        <TouchableOpacity
          style={styles.logoutButton}
          onPress={handleLogout}
          disabled={loggingOut}
          activeOpacity={0.8}
        >
          {loggingOut ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.logoutText}>
              LOGOUT
            </Text>
          )}
        </TouchableOpacity>

        <Text style={styles.footer}>
          © {new Date().getFullYear()} Anuranga24 JCB Rental
        </Text>

      </ScrollView>
    </View>
  );
}

export default DashboardScreen;
