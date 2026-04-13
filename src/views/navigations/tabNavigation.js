import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductListingScreen from '../productListing';
import { Colors } from '../../assets/styles/Colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TAB_CONFIG = [
    { name: 'Home', icon: require('../../assets/images/home.png') },
    { name: 'Likes', icon: require('../../assets/images/heart.png') },
    { name: 'Bag', icon: require('../../assets/images/bag.png') },
    { name: 'Profile', icon: require('../../assets/images/person.png') },
    { name: 'Setting', icon: require('../../assets/images/setting.png') },
];

const Tab = createBottomTabNavigator();

const TabNavigation = () => {
    // const insets = useSafeAreaInsets(); 

    return (
        <Tab.Navigator
            screenOptions={({ route }) => {
                const tab = TAB_CONFIG.find((t) => t.name === route.name);

                return {
                    headerShown: false,
                    tabBarIcon: ({ focused }) => (
                        <Image
                            source={tab.icon}
                            style={[
                                styles.tabIcon,
                                { tintColor: focused ? Colors.green : Colors.darkGrey },
                            ]}
                            resizeMode="contain"
                        />
                    ),

                    tabBarActiveTintColor: Colors.green,
                    tabBarInactiveTintColor: Colors.darkGrey,
                    tabBarStyle: {
                        backgroundColor: Colors.white,
                        paddingTop: 7,
                        paddingHorizontal: 8,
                        // paddingBottom: Math.max(insets.bottom, 6),
                        // height: 60 + Math.max(insets.bottom, 6),
                        shadowColor: Colors.black,
                        shadowOffset: { width: 0, height: -3 },
                        shadowOpacity: 0.08,
                        shadowRadius: 12,
                        elevation: 16,
                    },

                    tabBarLabelStyle: {
                        fontSize: 11,
                        fontWeight: '500',
                        letterSpacing: 0.1,
                    },
                };
            }}
        >
            {TAB_CONFIG.map((tab) => (
                <Tab.Screen
                    key={tab.name}
                    name={tab.name}
                    component={ProductListingScreen}
                />
            ))}
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabIcon: {
        width: 24,
        height: 24,
    },
});

export default TabNavigation;