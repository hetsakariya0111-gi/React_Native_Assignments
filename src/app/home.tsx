import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  AppState,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as LocalAuthentication from 'expo-local-authentication';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  const [user, setUser] = useState<{ fullName: string; email: string } | null>(null);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Biometric Device Info States
  const [hasHardware, setHasHardware] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [biometricType, setBiometricType] = useState<'FACE' | 'FINGERPRINT' | 'BOTH' | 'NONE'>('NONE');
  const [securityLevel, setSecurityLevel] = useState<string>('Checking...');
  const [biometricMessage, setBiometricMessage] = useState<string>('');

  useEffect(() => {
    const initializeScreen = async () => {
      // 1. Check login status
      const isLoggedIn = await AsyncStorage.getItem('isLoggedIn');
      if (isLoggedIn !== 'true') {
        router.replace('/');
        return;
      }

      const savedUserString = await AsyncStorage.getItem('registeredUser');
      if (savedUserString) {
        setUser(JSON.parse(savedUserString));
      }

      // 2. Check Biometric Hardware & Enrollment
      await checkBiometricSupport();
    };

    initializeScreen();

    // Bonus Task 5: Auto-lock confidential data when leaving/backgrounding the app
    const subscription = AppState.addEventListener('change', (nextAppState) => {
      if (nextAppState === 'background' || nextAppState === 'inactive') {
        setIsUnlocked(false);
      }
    });

    return () => {
      subscription.remove();
      setIsUnlocked(false); // Lock when unmounting/leaving screen
    };
  }, []);

  const checkBiometricSupport = async () => {
    try {
      // Method 1: Check hardware availability
      const compatible = await LocalAuthentication.hasHardwareAsync();
      setHasHardware(compatible);

      if (!compatible) {
        setBiometricMessage('Biometric hardware is not available on this device.');
        return;
      }

      // Method 2: Check if biometrics are enrolled
      const enrolled = await LocalAuthentication.isEnrolledAsync();
      setIsEnrolled(enrolled);

      if (!enrolled) {
        setBiometricMessage('No fingerprint or face authentication enrolled on this device.');
      }

      // Method 3: Identify supported authentication types
      const types = await LocalAuthentication.supportedAuthenticationTypesAsync();
      const hasFace = types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION);
      const hasFingerprint = types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT);

      if (hasFace && hasFingerprint) {
        setBiometricType('BOTH');
      } else if (hasFace) {
        setBiometricType('FACE');
      } else if (hasFingerprint) {
        setBiometricType('FINGERPRINT');
      } else {
        setBiometricType('NONE');
      }

      // Method 5: Check enrolled security level
      const level = await LocalAuthentication.getEnrolledLevelAsync();
      if (level === LocalAuthentication.SecurityLevel.BIOMETRIC_STRONG) {
        setSecurityLevel('Strong Biometric');
      } else if (level === LocalAuthentication.SecurityLevel.BIOMETRIC_WEAK) {
        setSecurityLevel('Weak Biometric');
      } else if (level === LocalAuthentication.SecurityLevel.SECRET) {
        setSecurityLevel('Device PIN / Pattern');
      } else {
        setSecurityLevel('None');
      }
    } catch (error) {
      setBiometricMessage('Error checking device biometric capabilities.');
    }
  };

  // Method 4: Trigger Biometric Authentication
  const handleUnlockData = async () => {
    setBiometricMessage('');

    if (!hasHardware) {
      Alert.alert('Unsupported Device', 'Your device does not support biometric authentication.');
      return;
    }

    if (!isEnrolled) {
      Alert.alert(
        'Not Enrolled',
        'No biometrics found. Please register a fingerprint or face lock in your device settings.'
      );
      return;
    }

    setIsAuthenticating(true);

    try {
      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Authenticate to unlock your confidential data',
        fallbackLabel: 'Use Device Passcode',
        cancelLabel: 'Cancel',
        disableDeviceFallback: false,
      });

      setIsAuthenticating(false);

      if (result.success) {
        setIsUnlocked(true);
      } else {
        setIsUnlocked(false);
        if (result.error === 'user_cancel') {
          setBiometricMessage('Authentication cancelled by user.');
        } else {
          setBiometricMessage('Authentication failed. Confidential data remains locked.');
        }
      }
    } catch (error) {
      setIsAuthenticating(false);
      setIsUnlocked(false);
      setBiometricMessage('An unexpected error occurred during authentication.');
    }
  };

  const handleLockData = () => {
    setIsUnlocked(false);
    setBiometricMessage('');
  };

  const handleLogout = () => {
    // Bonus Task 6: Confirmation alert before logout
    Alert.alert('Logout', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Logout',
        style: 'destructive',
        onPress: async () => {
          setIsUnlocked(false); // Ensure data is locked on logout
          await AsyncStorage.removeItem('isLoggedIn');
          router.replace('/');
        },
      },
    ]);
  };

  // Helper for Bonus Tasks 1 & 2 (Icons & Labels)
  const getBiometricLabel = () => {
    if (biometricType === 'BOTH') return 'Fingerprint & Face ID Supported';
    if (biometricType === 'FACE') return 'Face Authentication Supported';
    if (biometricType === 'FINGERPRINT') return 'Fingerprint Authentication Supported';
    return 'Biometrics Unavailable';
  };

  const getBiometricIconName = () => {
    if (biometricType === 'FACE') return 'scan-outline';
    return 'finger-print-outline';
  };

  if (!user) return null;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* User Profile Header Card */}
      <View style={styles.card}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.welcomeText}>Welcome, {user.fullName}!</Text>
            <Text style={styles.emailText}>{user.email}</Text>
          </View>
          <TouchableOpacity style={styles.logoutIconBtn} onPress={handleLogout}>
            <Ionicons name="log-out-outline" size={22} color="#ef4444" />
          </TouchableOpacity>
        </View>

        {/* Biometric Hardware Info Badge (Bonus Task 1 & 2) */}
        <View style={styles.bioInfoBanner}>
          <Ionicons name={getBiometricIconName()} size={20} color="#2563eb" />
          <View style={{ marginLeft: 10 }}>
            <Text style={styles.bioInfoTitle}>{getBiometricLabel()}</Text>
            <Text style={styles.bioInfoSub}>Security Level: {securityLevel}</Text>
          </View>
        </View>
      </View>

      {/* Biometric Vault / Confidential Data Section */}
      <View style={styles.card}>
        <View style={styles.vaultHeader}>
          <Text style={styles.sectionTitle}>Confidential Vault</Text>
          {/* Bonus Task 4: Authentication Status Indicator */}
          <View style={[styles.statusBadge, isUnlocked ? styles.unlockedBadge : styles.lockedBadge]}>
            <Ionicons
              name={isUnlocked ? 'lock-open' : 'lock-closed'}
              size={14}
              color={isUnlocked ? '#15803d' : '#b91c1c'}
            />
            <Text style={[styles.statusText, isUnlocked ? styles.unlockedText : styles.lockedText]}>
              {isUnlocked ? 'Unlocked' : 'Locked'}
            </Text>
          </View>
        </View>

        {biometricMessage ? <Text style={styles.warningText}>{biometricMessage}</Text> : null}

        {!isUnlocked ? (
          /* Locked View */
          <View style={styles.lockedContainer}>
            <Ionicons name={getBiometricIconName()} size={54} color="#94a3b8" />
            <Text style={styles.lockedTitle}>Data is Protected</Text>
            <Text style={styles.lockedDesc}>
              Verify your identity using biometrics to view your sensitive account details.
            </Text>

            <TouchableOpacity
              style={styles.unlockButton}
              onPress={handleUnlockData}
              disabled={isAuthenticating}
            >
              {isAuthenticating ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <>
                  <Ionicons name={getBiometricIconName()} size={20} color="#fff" style={{ marginRight: 8 }} />
                  <Text style={styles.buttonText}>Unlock My Data</Text>
                </>
              )}
            </TouchableOpacity>
          </View>
        ) : (
          /* Unlocked Confidential Data View */
          <View style={styles.dataContainer}>
            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Account Number</Text>
              <Text style={styles.dataValue}>XXXX-XXXX-8942</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Account Balance</Text>
              <Text style={styles.dataValue}>₹ 1,45,800.00</Text>
            </View>

            <View style={styles.dataRow}>
              <Text style={styles.dataLabel}>Registered Mobile Number</Text>
              <Text style={styles.dataValue}>+91 98765 43210</Text>
            </View>

            <View style={[styles.dataRow, { borderBottomWidth: 0 }]}>


<Ionicons name="lock-closed-outline" size={18} color="#fff" style={{ marginRight: 6 }} />
)}
{/* Bottom Logout Button */}
);
}
const styles = StyleSheet.create({
container: {
flexGrow: 1,
backgroundColor: '#f1f5f9',
padding: 20,
paddingTop: 50,
},
card: {
backgroundColor: '#fff',
borderRadius: 16,
padding: 20,
marginBottom: 16,
shadowColor: '#000',
shadowOpacity: 0.06,
shadowRadius: 8,
elevation: 3,
},
headerRow: {
flexDirection: 'row',
alignItems: 'center',
justifyContent: 'space-between',
marginBottom: 14,
},
welcomeText: { fontSize: 22, fontWeight: 'bold', color: '#0f172a' },
emailText: { fontSize: 14, color: '#64748b', marginTop: 2 },
logoutIconBtn: {
padding: 8,
backgroundColor: '#fee2e2',
borderRadius: 10,
},
bioInfoBanner: {
flexDirection: 'row',
alignItems: 'center',
backgroundColor: '#eff6ff',
padding: 12,
borderRadius: 10,
},
bioInfoTitle: { fontSize: 13, fontWeight: '600', color: '#1e40af' },
bioInfoSub: { fontSize: 12, color: '#3b82f6', marginTop: 2 },
vaultHeader: {
flexDirection: 'row',
justifyContent: 'space-between',
alignItems: 'center',
marginBottom: 16,
},
sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1e293b' },
statusBadge: {
flexDirection: 'row',
alignItems: 'center',
paddingHorizontal: 10,
paddingVertical: 4,
borderRadius: 20,
},
lockedBadge: { backgroundColor: '#fee2e2' },
unlockedBadge: { backgroundColor: '#dcfce7' },
statusText: { fontSize: 12, fontWeight: '700', marginLeft: 4 },
lockedText: { color: '#b91c1c' },
unlockedText: { color: '#15803d' },
warningText: {
backgroundColor: '#fef3c7',
color: '#b45309',
padding: 10,
borderRadius: 8,
fontSize: 13,
marginBottom: 14,
textAlign: 'center',
},
lockedContainer: {
alignItems: 'center',
paddingVertical: 20,
},
lockedTitle: { fontSize: 17, fontWeight: '700', color: '#334155', marginTop: 12 },
lockedDesc: {
fontSize: 13,
color: '#64748b',
textAlign: 'center',
marginTop: 6,
marginBottom: 20,
paddingHorizontal: 10,
},
unlockButton: {
flexDirection: 'row',
backgroundColor: '#2563eb',
paddingVertical: 14,
paddingHorizontal: 24,
borderRadius: 10,
alignItems: 'center',
width: '100%',
justifyContent: 'center',
},
dataContainer: {
backgroundColor: '#f8fafc',
borderRadius: 12,
padding: 14,
borderWidth: 1,
borderColor: '#e2e8f0',
},
dataRow: {
paddingVertical: 10,
borderBottomWidth: 1,
borderBottomColor: '#e2e8f0',
},
dataLabel: { fontSize: 12, color: '#64748b', marginBottom: 2 },
dataValue: { fontSize: 15, fontWeight: '600', color: '#0f172a' },
lockButton: {
flexDirection: 'row',
backgroundColor: '#475569',
paddingVertical: 13,
borderRadius: 10,
alignItems: 'center',
justifyContent: 'center',
marginTop: 16,
},
buttonText: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
fullLogoutButton: {
backgroundColor: '#ef4444',
padding: 15,
borderRadius: 10,
alignItems: 'center',
marginTop: 4,
},
fullLogoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});