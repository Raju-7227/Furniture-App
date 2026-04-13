import { Platform } from "react-native";
import TabNavigation from "./tabNavigation";
import SplashScreen from "../splashScreen";
import ProductDetailScreen from "../productDetail";
const { createStackNavigator, TransitionPresets } = require("@react-navigation/stack");

const Stack = createStackNavigator();

const screenFadeTransition = {
    cardStyleInterpolator: ({ current }) => {
        return {
            cardStyle: {
                opacity: current.progress,
            },
            overlayStyle: {
                opacity: current.progress.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0, 0.5],
                    extrapolate: "clamp",
                }),
            },
        };
    },
};


const StackScreens = () => {
    return (
        <Stack.Navigator
            initialRouteName={'splash'}
            screenOptions={{
                ...TransitionPresets.SlideFromRightIOS,
                presentation: Platform.OS === 'android' ? 'modal' : null,
                cardStyleInterpolator: screenFadeTransition.cardStyleInterpolator,
            }}
        >
            <Stack.Screen
                name="splash"
                component={SplashScreen}
                options={{
                    headerShown: false
                }}
            />
            <Stack.Screen
                name="tabScreens"
                component={TabNavigation}
                options={{
                    headerShown: false
                }}
            />
              <Stack.Screen
                name="productDetail"
                component={ProductDetailScreen}
                options={{
                    headerShown: false
                }}
            />
        </Stack.Navigator>
    );
};

export default StackScreens;