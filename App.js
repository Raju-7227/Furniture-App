import React, { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from 'react-native';
import StackNavigation from "./src/views/navigations/stackNavigation";
import { Linking } from "react-native";
import { Colors } from "./src/assets/styles/Colors";

const App = () => {

  const linking = {
    prefixes: ["https://io.pixelsoftwares.com"],
    config: {
      screens: {
        tabScreens: "test.txt",
      },
    },
  };


  useEffect(() => {
    const handleDeepLink = (event) => {
      console.log("Opened with URL:", event.url);
    };

    Linking.addEventListener("url", handleDeepLink);

    Linking.getInitialURL().then((url) => {
      if (url) {
        console.log("App opened from:", url);
      }
    });

    return () => {
      Linking.removeAllListeners("url");
    };
  }, []);

  return (
    // <SafeAreaProvider>
      <NavigationContainer linking={linking}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.bg} />
        <StackNavigation />
      </NavigationContainer>
    // </SafeAreaProvider>
  );
};

export default App;
