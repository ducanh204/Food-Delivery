/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { NavigationContainer } from '@react-navigation/native';
import screen from './src/screen';

const Stack = createNativeStackNavigator();
  const App = () => {
  return <>
    <NavigationContainer>
      <Stack.Navigator >
        <Stack.Screen name="screen" component={screen} options={{ headerShown: false }} />
      </Stack.Navigator>
    </NavigationContainer>

  </>
}


export default App;
