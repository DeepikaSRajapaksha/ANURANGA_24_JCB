
import React, { useState } from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StatusBar,
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  ActivityIndicator,
  Alert,
} from 'react-native';

import axios from 'axios';
import styles from './LoginStyles';
import { loginUser } from '../../services/authService';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

function LoginScreen({ navigation }: Props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter your email address and password.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      setLoading(true);

      // Connect to the real Laravel backend.
      const user = await loginUser(email, password);

        setPassword('');

        navigation.replace('Dashboard', {
        user: user,
        });

      setPassword('');

    } catch (err: unknown) {
      let message = 'Unable to connect to the server. Please try again.';

      if (axios.isAxiosError(err)) {
        if (err.response?.status === 401) {
          message = 'Incorrect email address or password.';
        } else if (err.response?.status === 403) {
          message = 'Access denied. An admin account is required.';
        } else if (err.response?.status === 422) {
          message =
            err.response.data?.message ||
            'Please check your login details.';
        } else if (err.response?.status === 500) {
          message = 'Server error. Please contact the administrator.';
        } else if (!err.response) {
          message =
            'Cannot reach the server. Check your Wi-Fi connection and API address.';
        } else {
          message =
            err.response.data?.message || message;
        }
      } else if (err instanceof Error) {
        message = err.message;
      }

      setError(message);

    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Forgot Password?',
      'Please contact your system administrator to reset your password.'
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Top Branding Section */}

        <View style={styles.banner}>

          <View style={styles.bannerContent}>

            <View style={styles.brandRow}>
              <Image
                source={require('../../../assets/jcb-logo.png')}
                style={styles.bannerLogo}
                resizeMode="contain"
              />

              <View>
                <Text style={styles.brandName}>
                  ANURANGA24
                </Text>

                <Text style={styles.brandSubtitle}>
                  JCB RENTAL MANAGEMENT
                </Text>
              </View>
            </View>

          </View>

        </View>

        {/* Login Form */}

        <View style={styles.formSection}>

          <View style={styles.formWrapper}>

            <View style={styles.heading}>

              <Text style={styles.headingTitle}>
                Welcome Back!
              </Text>

              <Text style={styles.headingDescription}>
                Sign in to your administrator account.
              </Text>

            </View>

            {/* Error Message */}

            {error !== '' && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>
                  {error}
                </Text>
              </View>
            )}

            {/* Email */}

            <View style={styles.inputGroup}>

              <Text style={styles.label}>
                EMAIL ADDRESS
              </Text>

              <View style={styles.inputWrapper}>

                <Text style={styles.inputIcon}>
                  ✉
                </Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your email address"
                  placeholderTextColor="#999999"
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  returnKeyType="next"
                />

              </View>

            </View>

            {/* Password */}

            <View style={styles.inputGroup}>

              <Text style={styles.label}>
                PASSWORD
              </Text>

              <View style={styles.inputWrapper}>

                <Text style={styles.inputIcon}>
                  🔒
                </Text>

                <TextInput
                  style={styles.input}
                  placeholder="Enter your password"
                  placeholderTextColor="#999999"
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  autoCapitalize="none"
                  autoCorrect={false}
                  editable={!loading}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                />

                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  disabled={loading}
                >
                  <Text style={styles.passwordToggle}>
                    {showPassword ? 'HIDE' : 'SHOW'}
                  </Text>
                </TouchableOpacity>

              </View>

            </View>

            {/* Forgot Password */}

            <View style={styles.options}>

              <View style={styles.secureLabel}>
                <Text style={styles.secureIcon}>
                  🔐
                </Text>

                <Text style={styles.rememberText}>
                  Secure admin access
                </Text>
              </View>

              <TouchableOpacity
                onPress={handleForgotPassword}
                disabled={loading}
              >
                <Text style={styles.forgotPassword}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>

            </View>

            {/* Sign In Button */}

            <TouchableOpacity
              style={[
                styles.loginButton,
                loading && styles.disabledButton,
              ]}
              onPress={handleLogin}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <>
                  <ActivityIndicator color="#171717" />

                  <Text style={styles.loginButtonText}>
                    AUTHENTICATING...
                  </Text>
                </>
              ) : (
                <>
                  <Text style={styles.loginButtonText}>
                    SIGN IN TO DASHBOARD
                  </Text>

                  <Text style={styles.arrow}>
                    →
                  </Text>
                </>
              )}

            </TouchableOpacity>

            {/* Security Information */}

            <View style={styles.securityCard}>

              <Text style={styles.securityIcon}>
                🛡
              </Text>

              <View style={styles.securityContent}>
                <Text style={styles.securityTitle}>
                  Protected Admin Access
                </Text>

                <Text style={styles.securityDescription}>
                  Your account is verified securely
                  through the Anuranga24 server.
                </Text>
              </View>

            </View>

            {/* Footer */}

            <View style={styles.footer}>

              <Text style={styles.footerBrand}>
                ANURANGA24
              </Text>

              <Text style={styles.bottomText}>
                © {new Date().getFullYear()} JCB Rental.
                All rights reserved.
              </Text>

            </View>

          </View>

        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  );
}

export default LoginScreen;

