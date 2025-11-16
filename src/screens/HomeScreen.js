import React from "react";
import { View, Text, Button } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex:1, justifyContent:"center", alignItems:"center" }}>
      <Text style={{ fontSize:22, marginBottom:20 }}>Store Request System</Text>

      <Button
        title="New Stock Request"
        onPress={() => navigation.navigate("Request")}
      />

      <Button
        title="My Requests"
        onPress={() => navigation.navigate("Status")}
      />
    </View>
  );
}
