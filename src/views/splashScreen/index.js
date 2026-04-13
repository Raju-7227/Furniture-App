import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import styles from './styles';

const SplashScreen = ({ navigation }) => {
  const timerRef = useRef(null);

  const navigateToHome = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'tabScreens' }],
    });
  };

  useEffect(() => {
    timerRef.current = setTimeout(() => {
      navigation.reset({
        index: 0,
        routes: [{ name: 'tabScreens' }],
      });
    },3000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      <ImageBackground
        source={require('../../assets/images/introBg.png')}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        <View style={styles.topOverlay} />

        <SafeAreaView style={styles.safeArea}>
          <View style={styles.textContainer}>
            <Text style={styles.headlineText}>
              Feel your personal{'\n'}expression by choosing{'\n'}
              the latest design of{'\n'}furniture
            </Text>
          </View>

          <View style={styles.bottomContainer}>
            <TouchableOpacity
              style={styles.getStartedBtn}
              onPress={navigateToHome}
              activeOpacity={0.85}
            >
              <Text style={styles.getStartedText}>Get Started</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
};

export default SplashScreen;