



import Icon from '@components/atom/Icon'
import { FC } from 'react'
import { StyleSheet, Text, View } from 'react-native'

interface TabIconProps{

    focused:boolean,
    size:number,
    color:string
}

export const HomeIcon:FC<TabIconProps> = ({focused,size,color}) => {

    return (
        <Icon
            family='Ionicons'
            name={focused ? 'home' : 'home-outline'}
            size={size}
            color={color}
        />
    )
}
export const CartIcon:FC<TabIconProps> = ({focused,size,color}) => {

    return (
        <Icon
            family='Ionicons'
            name={focused ? 'cart' : 'cart-outline'}
            size={size}
            color={color}
        />
    )
}
export const CategoriesIcon:FC<TabIconProps> = ({focused,size,color}) => {

    return (
        <Icon
            family='Ionicons'
            name={focused ? 'grid' : 'grid-outline'}
            size={size}
            color={color}
        />
    )
}
export const AccountIcon:FC<TabIconProps> = ({focused,size,color}) => {

    return (
        <Icon
            family='Ionicons'
            name={focused ? 'person' : 'person-outline'}
            size={size}
            color={color}
        />
    )
}
