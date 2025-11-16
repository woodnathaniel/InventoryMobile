/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React, {useEffect} from 'react';
import { useDispatch, useSelector } from "react-redux";
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, Text } from 'react-native';
import {SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { enableScreens } from 'react-native-screens';
import { store } from './src/redux/store'
import { fetchInventory } from './src/redux/inventorySlice';
import  AppNavigator  from './src/navigation/AppNavigator';
import  { fetchBalanceData } from './src/services/api'




enableScreens();


function App() {
  const dispatch = useDispatch();


  useEffect(()=>{
  // const fetchData = async () => {
  //   fetchBalanceData()
  // }
  // console.log(fetchData);
//   const fetchBalanceData = async () => {
//     try {
//       const res = await fetch("http://10.0.2.2:4000/inventory");
//       const json = await res.json();
//       console.log("API RESULT:", json);
//       alert("Items found: " + json.items.length);
//     } catch (err) {
//       console.log("API ERROR:", err);
//       alert("Error: " + err.message);
//     }
//   };

//  fetchBalanceData();
  dispatch(fetchInventory());
  }, [])


  const isDarkMode = useColorScheme() === 'dark';

  return (

      <SafeAreaProvider>
        <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
        {/* <AppContent /> */}
        <AppNavigator />
      </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();
  console.log('App content. ..ooo')

  return (
    <View style={styles.container}>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      <Text>Hello, this is a sample React Native App!</Text>
      
      {/* <NewAppScreen
        templateFileName="App.jsx"
        safeAreaInsets={safeAreaInsets}
      /> */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    color:'red'
  },
});

export default App;
