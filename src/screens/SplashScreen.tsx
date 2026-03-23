import React, {useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Dimensions,
  Animated,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {RootStackParamList} from '../navigation/AppNavigator';

const {width, height} = Dimensions.get('window');

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Splash'>;
};

const SplashScreen: React.FC<Props> = ({navigation}) => {
  // 1. Increased bar count slightly for a denser look (10 bars)
  const bars = Array.from({length: 10}, () => useRef(new Animated.Value(0.3)).current);

  useEffect(() => {
    const animations = bars.map((bar, i) =>
      Animated.loop(
        Animated.sequence([
          // 2. Consistent staggered delay creates the "traveling wave" effect
          Animated.delay(i * 120),
          Animated.timing(bar, {
            toValue: 1.2, // Peaks slightly higher for more energy
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(bar, {
            toValue: 0.3,
            duration: 500,
            useNativeDriver: true,
          }),
        ]),
      ),
    );
    Animated.parallel(animations).start();
  }, []);

  // Laser lines positions
  const laserLines = [
    {left: '15%', rotate: '15deg', top: -50, color: '#7B2FFF'},
    {left: '35%', rotate: '-10deg', top: -80, color: '#00C8FF'},
    {left: '55%', rotate: '5deg', top: -30, color: '#A44FFF'},
    {left: '75%', rotate: '-20deg', top: -60, color: '#3B82F6'},
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#08061A" />

      {/* Decorative laser lines */}
      {laserLines.map((line, idx) => (
        <View
          key={idx}
          style={[
            styles.laserLine,
            {
              left: line.left as any,
              top: line.top,
              transform: [{rotate: line.rotate}],
            },
          ]}>
          <LinearGradient
            colors={[line.color + '00', line.color + 'AA', line.color + '00']}
            style={styles.laserGradient}
          />
        </View>
      ))}

      {/* Ambient glow blob */}
      <View style={styles.glowBlob} />

      {/* App Icon */}
      <View style={styles.iconWrapper}>
        <LinearGradient
          colors={['#4C8EFF', '#6B5EFF']}
          style={styles.iconGradient}
          start={{x: 0, y: 0}}
          end={{x: 1, y: 1}}>
          {/* Person figure */}
          <View style={styles.personHead} />
          <View style={styles.personBody} />
          <View style={styles.musicNote}>
            <Text style={styles.musicNoteText}>♪</Text>
          </View>
        </LinearGradient>
      </View>

      {/* Title */}
      <Text style={styles.title}>
        <Text style={styles.titleGradient1}>Meet My{'\n'}</Text>
        <Text style={styles.titleGradient2}>Artist</Text>
      </Text>

      {/* Subtitle */}
      <Text style={styles.subtitle}>CONNECTING ARTISTS WITH EVENTS</Text>

      {/* Sound Wave Bars - Updated for Rhythmic Motion */}
      <View style={styles.waveContainer}>
        {bars.map((anim, i) => (
          <Animated.View
            key={i}
            style={[
              styles.waveBar,
              {
                // 3. Using transform for better performance and smoother motion
                transform: [{ scaleY: anim }],
                // 4. Vibrant color palette from the video
                backgroundColor: i % 3 === 0 ? '#7B2FFF' : i % 3 === 1 ? '#00C8FF' : '#FF2D55',
                height: 35, // Consistent base height
              },
            ]}
          />
        ))}
      </View>

      {/* Buttons */}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Register')}>
          <LinearGradient
            colors={['#8B2FFF', '#6B2FEF']}
            start={{x: 0, y: 0}}
            end={{x: 1, y: 0}}
            style={styles.primaryBtn}>
            <Text style={styles.primaryBtnText}>Get Started</Text>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          style={styles.secondaryBtn}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.secondaryBtnText}>I already have an account</Text>
        </TouchableOpacity>
      </View>

      {/* Badge pills */}
      <View style={styles.badgesRow}>
        <View style={[styles.badge, {borderColor: '#A44FFF'}]}>
          <Text style={styles.badgeText}>🎵 500+ Artists</Text>
        </View>
        <View style={[styles.badge, {borderColor: '#4C8EFF'}]}>
          <Text style={styles.badgeText}>⚡ Instant Booking</Text>
        </View>
        <View style={[styles.badge, {borderColor: '#FFB800'}]}>
          <Text style={styles.badgeText}>🏆 Verified</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#08061A',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  laserLine: {
    position: 'absolute',
    width: 2,
    height: height * 0.65,
  },
  laserGradient: {
    flex: 1,
    width: '100%',
  },
  glowBlob: {
    position: 'absolute',
    top: height * 0.15,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#5B2FBF',
    opacity: 0.12,
    alignSelf: 'center',
  },
  iconWrapper: {
    marginBottom: 24,
    shadowColor: '#6B5EFF',
    shadowOffset: {width: 0, height: 8},
    shadowOpacity: 0.6,
    shadowRadius: 20,
    elevation: 12,
  },
  iconGradient: {
    width: 90,
    height: 90,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  personHead: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: 'rgba(255,255,255,0.9)',
    marginBottom: 4,
  },
  personBody: {
    width: 34,
    height: 22,
    borderTopLeftRadius: 17,
    borderTopRightRadius: 17,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  musicNote: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  musicNoteText: {
    color: '#FFD700',
    fontSize: 16,
  },
  title: {
    textAlign: 'center',
    marginBottom: 10,
    lineHeight: 54,
  },
  titleGradient1: {
    fontSize: 46,
    fontWeight: '900',
    color: '#C77DFF',
    letterSpacing: 1,
  },
  titleGradient2: {
    fontSize: 46,
    fontWeight: '900',
    color: '#7B2FFF',
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 11,
    letterSpacing: 3.5,
    color: '#8899BB',
    textAlign: 'center',
    marginBottom: 24,
  },
  waveContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center', // Centered alignment
    gap: 3.5, // Tighter gap for a more fluid wave
    height: 60,
    marginBottom: 40,
  },
  waveBar: {
    width: 4, // Thinner bars match the video aesthetic better
    borderRadius: 4,
  },
  buttonsContainer: {
    width: '100%',
    gap: 14,
    marginBottom: 32,
  },
  primaryBtn: {
    height: 54,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  secondaryBtn: {
    height: 54,
    borderRadius: 30,
    borderWidth: 1,
    borderColor: '#2A2750',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#0D0B28',
  },
  secondaryBtnText: {
    color: '#B0BBDD',
    fontSize: 15,
    fontWeight: '500',
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 8,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    backgroundColor: 'rgba(255,255,255,0.04)',
  },
  badgeText: {
    color: '#CCCCDD',
    fontSize: 11,
    fontWeight: '500',
  },
});

export default SplashScreen;