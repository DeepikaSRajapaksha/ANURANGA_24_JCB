
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface Props {
  onNotificationPress?: () => void;
  onProfilePress?: () => void;
}

export default function TopHeader({
  onNotificationPress,
  onProfilePress,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.brandContainer}>
        <Image
          source={require('../../assets/jcb-logo.png')}
          style={styles.logo}
          resizeMode="contain"
        />

        <View>
          <Text style={styles.brandName}>ANURANGA24</Text>
          <Text style={styles.subtitle}>JCB RENTAL MANAGEMENT</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.iconButton}
          onPress={onNotificationPress}
        >
          <MaterialCommunityIcons
            name="bell-outline"
            size={23}
            color="#252525"
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.iconButton}
          onPress={onProfilePress}
        >
          <MaterialCommunityIcons
            name="account-circle-outline"
            size={25}
            color="#252525"
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 65,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  brandContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  logo: {
    width: 42,
    height: 42,
  },
  brandName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#222222',
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 9,
    color: '#777777',
    marginTop: 3,
    letterSpacing: 0.4,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
