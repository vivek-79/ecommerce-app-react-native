import { View, Text, StyleSheet, Image } from 'react-native'
import { FC, useEffect } from 'react'
import { Colors, screenHeight, screenWidth } from '@utils/Constants'
import { resetAndNavigate } from '@navigation/NavigationUtil'

const SplashScreen:FC = () => {


    useEffect(()=>{

        const timeout = setTimeout(()=>{
            resetAndNavigate('MainNavigation')
        },1000)

        return ()=> clearInterval(timeout);
    },[])

    return (
        <View style={styles.container}>
            <Image 
                source={require('@assets/images/logo_t.png')}
                style={styles.image}
            />
        </View>
    )
}

const styles = StyleSheet.create({
  
    container:{
        flex:1,
        justifyContent:'center',
        alignItems:'center',
        backgroundColor:Colors.primary
    },
    image:{
        width:screenWidth*0.35,
        height:screenHeight*0.35,
        resizeMode:'contain'
    }
})

export default SplashScreen