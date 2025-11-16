import React from "react";
import { View, Text, Button } from "react-native";
import { createStockRequest, testRaw, getAllRequests } from "../services/firebase";
import RequestModal from "../modal/RequestModal";

export default function RequestScreen() {


  const testAPI = async () => {
  try {
    const res = await fetch("http://10.0.2.2:4000/inventory");
    const json = await res.json();
    console.log("API RESULT:", json);
    alert("Items found: " + json.items.length);
  } catch (err) {
    console.log("API ERROR:", err);
    alert("Error: " + err.message);
  }
};



  const testRequest = async (form) => {
    console.log('creating the stock request api called');
    
    const result = await createStockRequest(form);

    console.log("RESULT:", result);
    alert(JSON.stringify(result));
  };

  return (
    <View style={{ flex:1, justifyContent: "center", alignItems:"center" }}>
      <Text>Testing Firestore</Text>
      <RequestModal onSubmit={testRequest}/>
      {/* <Button title="Send Test Request" onPress={} /> */}
    </View>
  );
}
