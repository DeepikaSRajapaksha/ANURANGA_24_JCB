
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';

const DashboardScreen = () => {
  const statistics = [
    { title: 'Total Machines', value: '24', icon: '🚜' },
    { title: 'Total Customers', value: '156', icon: '👥' },
    { title: 'Rental Requests', value: '12', icon: '📋' },
    { title: 'Active Rentals', value: '08', icon: '🔑' },
  ];

  return (
    <View style={styles.container}>
      <StatusBar backgroundColor="#171717" barStyle="light-content" />

      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>ANURANGA24</Text>
            <Text style={styles.subtitle}>ADMIN PANEL</Text>
          </View>

          <TouchableOpacity style={styles.profile}>
            <Text style={styles.profileText}>A</Text>
          </TouchableOpacity>
        </View>

        {/* Welcome */}
        <View style={styles.welcome}>
          <Text style={styles.welcomeText}>Welcome Back, Admin!</Text>
          <Text style={styles.description}>
            Manage your rental business from here.
          </Text>
        </View>

        {/* Statistics */}
        <Text style={styles.sectionTitle}>Business Overview</Text>

        <View style={styles.statsContainer}>
          {statistics.map((item, index) => (
            <View style={styles.card} key={index}>
              <Text style={styles.icon}>{item.icon}</Text>
              <Text style={styles.value}>{item.value}</Text>
              <Text style={styles.cardTitle}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* Quick Actions */}
        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>🚜</Text>
          <View>
            <Text style={styles.actionTitle}>Manage Machines</Text>
            <Text style={styles.actionDescription}>
              Add, update and view machines
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>📋</Text>
          <View>
            <Text style={styles.actionTitle}>Rental Requests</Text>
            <Text style={styles.actionDescription}>
              Review customer rental requests
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton}>
          <Text style={styles.actionIcon}>👥</Text>
          <View>
            <Text style={styles.actionTitle}>Manage Customers</Text>
            <Text style={styles.actionDescription}>
              View registered customers
            </Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            Anuranga24 Admin Mobile App
          </Text>
        </View>

      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#171717',
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brand: {
    color: '#FFD600',
    fontSize: 23,
    fontWeight: '900',
    letterSpacing: 1,
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 11,
    letterSpacing: 3,
    marginTop: 4,
  },
  profile: {
    backgroundColor: '#FFD600',
    width: 42,
    height: 42,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#171717',
  },
  welcome: {
    padding: 22,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#171717',
  },
  description: {
    fontSize: 14,
    color: '#777',
    marginTop: 7,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#171717',
    marginHorizontal: 22,
    marginTop: 12,
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
  },
  card: {
    width: '46%',
    backgroundColor: '#FFFFFF',
    margin: '2%',
    padding: 18,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#FFD600',
  },
  icon: {
    fontSize: 27,
  },
  value: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#171717',
    marginTop: 10,
  },
  cardTitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 12,
    padding: 17,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  actionIcon: {
    fontSize: 25,
    marginRight: 15,
  },
  actionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#171717',
  },
  actionDescription: {
    fontSize: 11,
    color: '#777',
    marginTop: 5,
  },
  arrow: {
    marginLeft: 'auto',
    fontSize: 27,
    color: '#999',
  },
  footer: {
    padding: 25,
    alignItems: 'center',
  },
  footerText: {
    color: '#999',
    fontSize: 12,
  },
});

export default DashboardScreen;
