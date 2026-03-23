import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  StatusBar,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Register'>;
};

type Role = 'artist' | 'organizer';

const RegisterScreen: React.FC<Props> = ({navigation}) => {
  const [role, setRole] = useState<Role>('artist');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  return (
    <KeyboardAvoidingView
      style={{flex: 1}}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <StatusBar barStyle="light-content" backgroundColor="#08061A" />
      <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled">

        {/* Background glow */}
        <View style={styles.topGlow} />

        {/* Header */}
        <Text style={styles.heading}>Create Account</Text>
        <Text style={styles.subheading}>Join the stage. Find your audience. 🎤</Text>

        {/* Role selector */}
        <Text style={styles.sectionLabel}>I AM A...</Text>
        <View style={styles.roleRow}>
          {/* Artist card */}
          <TouchableOpacity
            style={[styles.roleCard, role === 'artist' && styles.roleCardActive]}
            onPress={() => setRole('artist')}
            activeOpacity={0.8}>
            {role === 'artist' ? (
              <LinearGradient
                colors={['#1A1040', '#2D1060']}
                style={[StyleSheet.absoluteFill, {borderRadius: 14}]}
              />
            ) : null}
            <View style={[styles.roleIconBg, role === 'artist' && styles.roleIconBgActive]}>
              <Text style={styles.roleEmoji}>🎤</Text>
            </View>
            <Text style={[styles.roleTitle, role === 'artist' && styles.roleTitleActive]}>
              Artist
            </Text>
            <Text style={styles.roleSubtitle}>Performer / Band</Text>
          </TouchableOpacity>

          {/* Organizer card */}
          <TouchableOpacity
            style={[styles.roleCard, role === 'organizer' && styles.roleCardActive]}
            onPress={() => setRole('organizer')}
            activeOpacity={0.8}>
            {role === 'organizer' ? (
              <LinearGradient
                colors={['#1A1040', '#2D1060']}
                style={[StyleSheet.absoluteFill, {borderRadius: 14}]}
              />
            ) : null}
            <View style={[styles.roleIconBg, role === 'organizer' && styles.roleIconBgActive]}>
              <Text style={styles.roleEmoji}>📋</Text>
            </View>
            <Text style={[styles.roleTitle, role === 'organizer' && styles.roleTitleActive]}>
              Organizer
            </Text>
            <Text style={styles.roleSubtitle}>Event Planner</Text>
          </TouchableOpacity>
        </View>

        {/* Full Name */}
        <Text style={styles.label}>FULL NAME</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputIcon}>👤</Text>
          <TextInput
            style={styles.input}
            placeholder="Your name"
            placeholderTextColor="#556080"
            value={fullName}
            onChangeText={setFullName}
          />
        </View>

        {/* Email */}
        <Text style={styles.label}>EMAIL ADDRESS</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputIcon}>✉</Text>
          <TextInput
            style={styles.input}
            placeholder="your@email.com"
            placeholderTextColor="#556080"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Phone */}
        <Text style={styles.label}>PHONE NUMBER</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputIcon}>📞</Text>
          <TextInput
            style={styles.input}
            placeholder="+91 98765 43210"
            placeholderTextColor="#556080"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </View>

        {/* Password */}
        <Text style={styles.label}>PASSWORD</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput
            style={styles.input}
            placeholder="Min. 8 characters"
            placeholderTextColor="#556080"
            secureTextEntry={true}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {/* Terms checkbox */}
        <TouchableOpacity
          style={styles.termsRow}
          onPress={() => setAgreed(!agreed)}
          activeOpacity={0.7}>
          <View style={[styles.checkbox, agreed && styles.checkboxChecked]}>
            {agreed && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={styles.termsText}>
            I agree to the{' '}
            <Text style={styles.termsLink}>Terms of Service</Text>
            {' '}and{' '}
            <Text style={styles.termsLink}>Privacy Policy</Text>
          </Text>
        </TouchableOpacity>

        {/* Create Account button */}
        <TouchableOpacity activeOpacity={0.85} style={{width: '100%'}}>
          <LinearGradient
            colors={['#00C8FF', '#00A0DD']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.createBtn}>
            <Text style={styles.createBtnText}>Create Account ✨</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Login link */}
        <View style={styles.loginRow}>
          <Text style={styles.loginPrompt}>Already have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#08061A',
    paddingHorizontal: 24,
    paddingTop: 48,
    paddingBottom: 40,
    alignItems: 'flex-start',
  },
  topGlow: {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#4C2FBF',
    opacity: 0.12,
  },
  heading: {
    fontSize: 34,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.3,
  },
  subheading: {
    fontSize: 14,
    color: '#8899BB',
    marginBottom: 28,
  },
  sectionLabel: {
    fontSize: 11,
    letterSpacing: 2,
    color: '#8899BB',
    fontWeight: '600',
    marginBottom: 12,
  },
  roleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
    width: '100%',
  },
  roleCard: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#2A2750',
    backgroundColor: '#0F0D28',
    overflow: 'hidden',
    minHeight: 110,
    justifyContent: 'center',
  },
  roleCardActive: {
    borderColor: '#8B2FFF',
    shadowColor: '#8B2FFF',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  roleIconBg: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#1E1B40',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  roleIconBgActive: {
    backgroundColor: '#2D1060',
  },
  roleEmoji: {
    fontSize: 20,
  },
  roleTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#AABBCC',
    marginBottom: 2,
  },
  roleTitleActive: {
    color: '#FFFFFF',
  },
  roleSubtitle: {
    fontSize: 11,
    color: '#556080',
    fontWeight: '400',
  },
  label: {
    color: '#8899BB',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginBottom: 8,
    alignSelf: 'flex-start',
  },
  inputWrapper: {
    width: '100%',
    height: 52,
    backgroundColor: '#12102E',
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#2A2750',
    marginBottom: 16,
  },
  inputIcon: {
    fontSize: 14,
    marginRight: 10,
    color: '#556080',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },
  termsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#2A2750',
    backgroundColor: '#12102E',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
    flexShrink: 0,
  },
  checkboxChecked: {
    backgroundColor: '#7B2FFF',
    borderColor: '#7B2FFF',
  },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '900',
  },
  termsText: {
    color: '#8899BB',
    fontSize: 13,
    flex: 1,
    flexWrap: 'wrap',
  },
  termsLink: {
    color: '#8B2FFF',
    fontWeight: '600',
  },
  createBtn: {
    height: 54,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    width: '100%',
  },
  createBtnText: {
    color: '#000000',
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  loginRow: {
    flexDirection: 'row',
    alignSelf: 'center',
    alignItems: 'center',
  },
  loginPrompt: {
    color: '#8899BB',
    fontSize: 14,
  },
  loginLink: {
    color: '#8B2FFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default RegisterScreen;
