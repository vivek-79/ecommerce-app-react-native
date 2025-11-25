/**
 * @format
 */

import { AppRegistry, Text } from 'react-native';
import App from './src/App';
import { name as appName } from './app.json';
import { configureReanimatedLogger , ReanimatedLogLevel } from 'react-native-reanimated'

// React native carousal keeps logging thats why
configureReanimatedLogger({
    level:ReanimatedLogLevel.warn,
    strict:false
})

if(Text.defaultProps){
    Text.defaultProps.allowFontScaling = false
}
else{
    Text.defaultProps ={}
    Text.defaultProps.allowFontScaling = false
}
AppRegistry.registerComponent(appName, () => App);
