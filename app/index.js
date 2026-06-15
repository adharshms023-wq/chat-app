import React, { useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import SplashScreen from './SplashScreen';
import AuthScreen from './screens/AuthScreen';
import HomeScreen from './screens/HomeScreen';
import MessageScreen from './screens/messageScreen';
import ContactList from './screens/HomeScreen';
import AddContactScreen from './screens/addContact';

const Stack = createNativeStackNavigator();

function Navigation() {
  return (
  
      <Stack.Navigator initialRouteName='Auth' screenOptions={{ animation: 'fade', headerShown:false }}>
        <Stack.Screen name='Auth' component={AuthScreen} />
        <Stack.Screen name='Home' component={HomeScreen} />
        <Stack.Screen name='Splash' component={SplashScreen} />
        <Stack.Screen name='chat' component={MessageScreen} />
        <Stack.Screen name='Contacts' component={ContactList} />
        <Stack.Screen name='AddContact' component={AddContactScreen} />
      </Stack.Navigator>

  );
}

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (

    <Navigation />

  );
};

export default App;