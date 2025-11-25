import { View, Text, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '@store/reduxHook'
import { getHomeContent } from './api/actions';

const Home = () => {

    const dispatch = useAppDispatch();
    const {data} = useAppSelector(state=> state.home)


    return (
        <View style={styles.container}>
            
        </View>
    )
}

const styles = StyleSheet.create({
    container:{ 
        flex: 1, 
        backgroundColor: '#fff' 
    }
})

export default Home