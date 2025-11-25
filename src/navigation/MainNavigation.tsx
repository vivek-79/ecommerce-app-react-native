
import Account from '@modules/account';
import Cart from '@modules/cart';
import Categories from '@modules/categories';
import Home from '@modules/home';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import { Colors } from '@utils/Constants';
import { FC } from 'react';
import { Platform } from 'react-native';
import { AccountIcon, CartIcon, CategoriesIcon, HomeIcon } from './TabIcon';


const Tab = createBottomTabNavigator();



const MainNavigation:FC = () => {

    const count =0;

    return (
        <Tab.Navigator
            initialRouteName='Home'
            screenOptions={{
                headerShown:false,
                tabBarHideOnKeyboard:true,
                tabBarActiveTintColor:Colors.active,
                tabBarInactiveTintColor:Colors.inactive,
                lazy:true,
                tabBarStyle:{
                    paddingTop:Platform.OS === 'android' ? 0 :10
                }
            }}
        >
            <Tab.Screen 
                name='Home' 
                component={Home}
                options={{
                    tabBarIcon:({focused,size,color})=>(
                        <HomeIcon focused={focused} size={size} color={color}/>
                    )
                }}
                
            />
            <Tab.Screen 
                name='Categories' 
                component={Categories}
                options={{
                    tabBarIcon: ({ focused, size, color }) => (
                        <CategoriesIcon focused={focused} size={size} color={color} />
                    )
                }} 
            />
            <Tab.Screen 
                name='Account' 
                component={Account}
                options={{
                    tabBarIcon: ({ focused, size, color }) => (
                        <AccountIcon focused={focused} size={size} color={color} />
                    ),
                    tabBarBadge: count >0 ? count : undefined,
                    tabBarBadgeStyle:{
                        height:18,
                        width:18
                    }
                }} 
            />
            <Tab.Screen
                name='Cart'
                component={Cart}
                options={{
                    tabBarIcon: ({ focused, size, color }) => (
                        <CartIcon focused={focused} size={size} color={color} />
                    )
                }}
            />
        </Tab.Navigator>
    )
}

export default MainNavigation