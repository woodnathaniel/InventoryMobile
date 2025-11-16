import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/HomeScreen";
import RequestScreen from "../screens/RequestScreen";
// import StatusScreen from "../screens/StatusScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Request" component={RequestScreen} />
        {/* <Stack.Screen name="Status" component={StatusScreen} /> */}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
