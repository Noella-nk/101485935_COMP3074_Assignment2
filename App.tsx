
import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createDrawerNavigator} from '@react-navigation/drawer';

import MainScreen from './src/screens/MainScreen';
import AboutScreen from './src/screens/AboutScreen';

const Drawer = createDrawerNavigator();

function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator
        initialRouteName="Pay Calculator"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1d3557',
          },
          headerTintColor: '#ffffff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
          drawerActiveTintColor: '#1d3557',
        }}>
        <Drawer.Screen
          name="Pay Calculator"
          component={MainScreen}
        />

        <Drawer.Screen
          name="About"
          component={AboutScreen}
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

export default App;
