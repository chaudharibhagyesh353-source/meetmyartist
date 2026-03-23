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
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

const LoginScreen: React.FC<Props> = ({navigation}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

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

        {/* App Icon */}
        <View style={styles.iconWrapper}>
          <LinearGradient
            colors={['#4C8EFF', '#6B5EFF']}
            style={styles.iconGradient}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 1}}>
            <View style={styles.personHead} />
            <View style={styles.personBody} />
          </LinearGradient>
        </View>

        {/* Title */}
        <Text style={styles.title}>Meet My Artist</Text>
        <Text style={styles.subtitle}>Welcome back, superstar 🌟</Text>

        {/* Google Button */}
        <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
          <Text style={styles.googleIcon}>G</Text>
          <Text style={styles.socialBtnText}>Continue with Google</Text>
        </TouchableOpacity>

        {/* Facebook Button */}
        <TouchableOpacity style={styles.socialBtn} activeOpacity={0.8}>
          <Text style={styles.fbIcon}>f</Text>
          <Text style={styles.socialBtnText}>Continue with Facebook</Text>
        </TouchableOpacity>

        {/* OR divider */}
        <View style={styles.dividerRow}>
          <View style={styles.dividerLine} />
          <Text style={styles.dividerText}>OR</Text>
          <View style={styles.dividerLine} />
        </View>

        {/* Email field */}
        <Text style={styles.label}>EMAIL OR MOBILE</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputIcon}>✉</Text>
          <TextInput
            style={styles.input}
            placeholder="artist@example.com"
            placeholderTextColor="#556080"
            keyboardType="email-address"
            autoCapitalize="none"
            value={email}
            onChangeText={setEmail}
          />
        </View>

        {/* Password field */}
        <Text style={styles.label}>PASSWORD</Text>
        <View style={styles.inputWrapper}>
          <Text style={styles.inputIcon}>🔒</Text>
          <TextInput
            style={styles.input}
            placeholder="••••••••"
            placeholderTextColor="#556080"
            secureTextEntry={!showPassword}
            value={password}
            onChangeText={setPassword}
          />
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Text style={styles.eyeIcon}>{showPassword ? '🙈' : '👁'}</Text>
          </TouchableOpacity>
        </View>

        {/* Forgot password */}
        <TouchableOpacity style={styles.forgotRow}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Sign In Button */}
        <TouchableOpacity activeOpacity={0.85}>
          <LinearGradient
            colors={['#8B2FFF', '#6B2FEF']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.signInBtn}>
            <Text style={styles.signInBtnText}>Sign In</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Sign Up link */}
        <View style={styles.signUpRow}>
          <Text style={styles.signUpPrompt}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('Register')}>
            <Text style={styles.signUpLink}>Sign Up</Text>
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
    paddingVertical: 40,
    alignItems: 'center',
  },
  topGlow: {
    position: 'absolute',
    top: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#4C2FBF',
    opacity: 0.15,
  },
  iconWrapper: {
    marginTop: 20,
    marginBottom: 18,
    shadowColor: '#6B5EFF',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 10,
  },
  iconGradient: {
    width: 80,
    height: 80,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personHead: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  personBody: {
    width: 30,
    height: 18,
    borderTopLeftRadius: 15,
    borderTopRightRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#FFFFFF',
    marginBottom: 6,
    letterSpacing: 0.5,
  },
  subtitle: {
    fontSize: 14,
    color: '#8899BB',
    marginBottom: 28,
  },
  socialBtn: {
    width: '100%',
    height: 52,
    backgroundColor: '#12102E',
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#2A2750',
  },
  googleIcon: {
    fontSize: 18,
    fontWeight: '900',
    color: '#4285F4',
    marginRight: 10,
    fontStyle: 'italic',
  },
  fbIcon: {
    fontSize: 20,
    fontWeight: '900',
    color: '#4267B2',
    marginRight: 10,
  },
  socialBtnText: {
    color: '#DDDDEE',
    fontSize: 15,
    fontWeight: '500',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginVertical: 20,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#2A2750',
  },
  dividerText: {
    color: '#778899',
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
    letterSpacing: 2,
  },
  label: {
    alignSelf: 'flex-start',
    color: '#8899BB',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.5,
    marginBottom: 8,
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
    fontSize: 15,
    marginRight: 10,
    color: '#556080',
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },
  eyeIcon: {
    fontSize: 16,
    marginLeft: 8,
  },
  forgotRow: {
    alignSelf: 'flex-end',
    marginBottom: 24,
    marginTop: -6,
  },
  forgotText: {
    color: '#8B2FFF',
    fontSize: 13,
    fontWeight: '600',
  },
  signInBtn: {
    width: 300,
    height: 54,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  signInBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  signUpRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  signUpPrompt: {
    color: '#8899BB',
    fontSize: 14,
  },
  signUpLink: {
    color: '#8B2FFF',
    fontSize: 14,
    fontWeight: '700',
  },
});

export default LoginScreen;
