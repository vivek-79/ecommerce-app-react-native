
import SplashScreen from '@modules/onboard';
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { FC } from 'react';
import { navigationRef } from './NavigationUtil';
import MainNavigation from './MainNavigation';



const Stack = createNativeStackNavigator();


const Navigation:FC = () => {
    return (
        <NavigationContainer ref={navigationRef}>
            <Stack.Navigator
            screenOptions={{
                headerShown:false
            }}
                initialRouteName='SplashScreen'
            >
                <Stack.Screen name='SplashScreen' component={SplashScreen} />
                <Stack.Screen name='MainNavigation' component={MainNavigation} />
            </Stack.Navigator>
        </NavigationContainer>
    )
}

export default Navigation