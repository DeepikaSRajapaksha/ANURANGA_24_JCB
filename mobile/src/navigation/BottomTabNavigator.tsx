
import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View, Text, StyleSheet } from 'react-native';

import DashboardScreen from '../screens/Dashboard/DashboardScreen';
import { AdminUser } from '../services/authService';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { SafeAreaView } from 'react-native-safe-area-context';
import TopHeader from '../components/TopHeader';

export type AdminTabParamList = {
  Home: { user: AdminUser };
  Machines: undefined;
  Bookings: undefined;
  Customers: undefined;
  Profile: { user: AdminUser };
};

const Tab = createBottomTabNavigator<AdminTabParamList>();

function PlaceholderScreen({ title }: { title: string }) {
  return (
    <View style={styles.placeholder}>
      <Text style={styles.placeholderTitle}>{title}</Text>
      <Text style={styles.placeholderText}>
        This section will be available here.
      </Text>
    </View>
  );
}

export default function BottomTabNavigator({
  user,
}: {
  user: AdminUser;
}) {
  const insets = useSafeAreaInsets();
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#FFFFFF' }} edges={['top']}>
        <TopHeader
        onNotificationPress={() => {
            console.log('Notifications pressed');
        }}
        onProfilePress={() => {
            // Navigate to Profile tab
        }}
        />

        <Tab.Navigator
        initialRouteName="Home"
        screenOptions={{
            headerShown: false,
            tabBarActiveTintColor: '#E5A000',
            tabBarInactiveTintColor: '#8A8A8A',
            tabBarStyle: {
            height: 60 + insets.bottom,
            paddingBottom: Math.max(insets.bottom, 8),
            paddingTop: 7,
            backgroundColor: '#FFFFFF',
            borderTopWidth: 1,
            borderTopColor: '#E5E7EB',
            elevation: 10,
        },
            tabBarLabelStyle: {
            fontSize: 11,
            fontWeight: '600',
            },
        }}
        >
        <Tab.Screen
            name="Home"
            component={DashboardScreen as React.ComponentType<any>}
            initialParams={{ user }}
            options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                name="home-variant"
                color={color}
                size={size + 2}
                />
            ),
            }}
        />

        <Tab.Screen
            name="Machines"
            options={{
            tabBarLabel: 'Machines',
            tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                name="excavator"
                color={color}
                size={size + 2}
                />
            ),
            }}
        >
            {() => <PlaceholderScreen title="Machines" />}
        </Tab.Screen>

        <Tab.Screen
            name="Bookings"
            options={{
            tabBarLabel: 'Bookings',
            tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                name="calendar-check"
                color={color}
                size={size + 2}
                />
            ),
            }}
        >
            {() => <PlaceholderScreen title="Bookings" />}
        </Tab.Screen>

        <Tab.Screen
            name="Profile"
            options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                name="account-circle"
                color={color}
                size={size + 2}
                />
            ),
            }}
        >
            {() => <PlaceholderScreen title="Profile" />}
        </Tab.Screen>

        <Tab.Screen
            name="Customers"
            options={{
            tabBarLabel: 'More',
            tabBarIcon: ({ color, size }) => (
                <MaterialCommunityIcons
                    name="dots-horizontal"
                    color={color}
                    size={size + 4}
                />
                ),
            }}
        >
            {() => <PlaceholderScreen title="More" />}
        </Tab.Screen>

        </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  placeholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
  },
  placeholderTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222',
  },
  placeholderText: {
    fontSize: 14,
    color: '#888888',
    marginTop: 8,
  },
});
