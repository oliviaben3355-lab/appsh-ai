import React, {useEffect, useRef} from 'react';
import {Animated, Easing, StyleSheet, Text, View} from 'react-native';

export type OrbState = 'idle' | 'listening' | 'speaking';

interface AppshOrbHudProps {
  state?: OrbState;
  personaName?: string;
}

export const AppshOrbHud: React.FC<AppshOrbHudProps> = ({
  state = 'idle',
  personaName = 'Appsh',
}) => {
  const pulse = useRef(new Animated.Value(0.6)).current;
  const wave = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const speed =
      state === 'speaking' ? 320 : state === 'listening' ? 520 : 1400;

    const pulseAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: state === 'speaking' ? 1.28 : 1.08,
          duration: speed,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: state === 'speaking' ? 0.85 : 0.72,
          duration: speed,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );

    const waveAnim = Animated.loop(
      Animated.sequence([
        Animated.timing(wave, {
          toValue: 1,
          duration: speed * 1.2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(wave, {
          toValue: -1,
          duration: speed * 1.2,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ]),
    );

    pulseAnim.start();
    waveAnim.start();

    return () => {
      pulseAnim.stop();
      waveAnim.stop();
    };
  }, [state, pulse, wave]);

  const statusLabel =
    state === 'speaking'
      ? 'SPEAKING'
      : state === 'listening'
        ? 'LISTENING'
        : 'ONLINE';

  const waveTranslateY = wave.interpolate({
    inputRange: [-1, 1],
    outputRange: [-3, 3],
  });

  return (
    <View style={styles.container}>
      <View style={styles.orbRow}>
        <Animated.View
          style={[
            styles.stringLine,
            {transform: [{translateY: waveTranslateY}]},
          ]}
        />
        <Animated.View style={[styles.orbGlow, {transform: [{scale: pulse}]}]}>
          <View style={styles.orbCore} />
        </Animated.View>
        <Animated.View
          style={[
            styles.stringLine,
            {transform: [{translateY: Animated.multiply(waveTranslateY, -1)}]},
          ]}
        />
      </View>
      <Text style={styles.label}>
        {personaName.toUpperCase()} · {statusLabel}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 6,
    paddingHorizontal: 14,
    backgroundColor: '#05080D',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 240, 255, 0.16)',
  },
  orbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  stringLine: {
    width: 44,
    height: 2,
    borderRadius: 2,
    backgroundColor: 'rgba(0, 240, 255, 0.55)',
  },
  orbGlow: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(0, 240, 255, 0.22)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  orbCore: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: '#00F0FF',
  },
  label: {
    marginTop: 3,
    fontSize: 10,
    letterSpacing: 1.4,
    color: '#7CEBFF',
    fontWeight: '600',
  },
});
