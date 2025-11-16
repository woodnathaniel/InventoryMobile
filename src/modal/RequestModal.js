// // src/components/RequestModal.js

// import React, { useState } from "react";
// import { useSelector } from "react-redux";
// import { Modal, View, Text, TextInput, StyleSheet, TouchableOpacity, } from "react-native";
// import { SearchDropdown } from "../components/SearchDropdown";




// export default function RequestModal({ visible, onClose, onSubmit }) {
    
//     const [form, setForm] = useState({
//         item_name: "",
//         quantity_requested: "",
//         reason: "",
//     });

//     const inventoryItems = useSelector(state => state.inventory.items);
//     const fuse = useSelector(state => state.inventory.fuse);


//     const handleChange = (name, value) => {
//         setForm({ ...form, [name]: value });
//     };

//     const handleSend = () => {
//         if (!form.item_name || !form.quantity_requested) {
//         alert("Please fill all required fields");
//         return;
//         }
//         onSubmit(form);
//         setForm({ item_name: "", quantity_requested: "", reason: "" });
//     };

//   return (
//     <Modal visible={visible} transparent animationType="slide">
//       <View style={styles.overlay}>
//         <View style={styles.box}>
//           <Text style={styles.title}>New Stock Request</Text>

//           <TextInput
//             placeholder="Item Name"
//             style={styles.input}
//             value={form.item_name}
//             onChangeText={(t) => handleChange("item_name", t)}
//           />

//           <TextInput
//             placeholder="Quantity"
//             style={styles.input}
//             keyboardType="number-pad"
//             value={form.quantity_requested}
//             onChangeText={(t) => handleChange("quantity_requested", t)}
//           />

//           <TextInput
//             placeholder="Reason (optional)"
//             style={[styles.input, { height: 70 }]}
//             multiline
//             value={form.reason}
//             onChangeText={(t) => handleChange("reason", t)}
//           />

//           <View style={styles.row}>
//             <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
//               <Text style={{ color: "#fff" }}>Cancel</Text>
//             </TouchableOpacity>

//             <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
//               <Text style={{ color: "#fff" }}>Send</Text>
//             </TouchableOpacity>
//           </View>
//         </View>
//       </View>
//     </Modal>
//   );
// }

// const styles = StyleSheet.create({
//   overlay: {
//     flex: 1,
//     backgroundColor: "rgba(0,0,0,0.4)",
//     justifyContent: "center",
//     alignItems: "center",
//     padding: 20,
//   },
//   box: {
//     width: "100%",
//     padding: 25,
//     borderRadius: 16,
//     backgroundColor: "#fff",
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: "700",
//     marginBottom: 20,
//     textAlign: "center",
//   },
//   input: {
//     width: "100%",
//     backgroundColor: "#f1f1f1",
//     padding: 12,
//     borderRadius: 10,
//     marginBottom: 12,
//   },
//   row: {
//     flexDirection: "row",
//     justifyContent: "space-between",
//     marginTop: 10,
//   },
//   closeBtn: {
//     backgroundColor: "#999",
//     padding: 12,
//     borderRadius: 10,
//     flex: 1,
//     marginRight: 10,
//     alignItems: "center",
//   },
//   sendBtn: {
//     backgroundColor: "#1E88E5",
//     padding: 12,
//     borderRadius: 10,
//     flex: 1,
//     marginLeft: 10,
//     alignItems: "center",
//   },
// });



// src/components/RequestModal.js

import React, { useState } from "react";
import { useSelector, useStore } from "react-redux";
import {
  Modal,
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";






export default function RequestModal({ visible, onClose, onSubmit }) {
    const store = useStore();
  const [form, setForm] = useState({
    item_name: "",
    quantity_requested: "",
    reason: "",
  });

  const [search, setSearch] = useState("");
  const fuse = useSelector((state) => state.inventory.fuse);
  const inventoryItems = useSelector((state) => state.inventory.items);
// 
  


  console.log("fuse:", fuse);
  console.log("inventoryItems:", inventoryItems);
  console.log("store state:", store.getState());
  

  const handleChange = (name, value) => {
    setForm({ ...form, [name]: value });
  };

  const handleSend = () => {
    if (!form.item_name || !form.quantity_requested) {
      alert("Please fill all required fields");
      return;
    }
    onSubmit(form);
    setForm({ item_name: "", quantity_requested: "", reason: "" });
    setSearch("");
  };

  const getSuggestions = () => {
    if (!search || !fuse) return [];
    return fuse.search(search).map((r) => r.item);
  };

  const suggestions = getSuggestions();
  console.log("Suggestions:", suggestions);

  return (
    <Modal visible={visible} transparent animationType="slide">
      <View style={styles.overlay}>
        <View style={styles.box}>
          <Text style={styles.title}>New Stock Request</Text>

          {/* ITEM NAME FIELD + SEARCH DROPDOWN */}
          <View style={{ width: "100%", position: "relative" }}>
            <TextInput
              placeholder="Item Name"
              style={styles.input}
              value={search || form.item_name}
              onChangeText={(t) => {
                setSearch(t);
                handleChange("item_name", t);
              }}
            />

            {search.length > 0 && suggestions.length > 0 && (
              <View style={styles.dropdown}>
                <ScrollView style={{ maxHeight: 180 }}>
                  {suggestions.slice(0, 10).map((item, i) => (
                    <TouchableOpacity
                      key={i}
                      style={styles.dropdownItem}
                      onPress={() => {
                        handleChange("item_name", item["Item Name"]);
                        setSearch(""); // close dropdown
                      }}
                    >
                      <Text>{item["Item Name"]}</Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            )}
          </View>

          {/* QUANTITY */}
          <TextInput
            placeholder="Quantity"
            style={styles.input}
            keyboardType="number-pad"
            value={form.quantity_requested}
            onChangeText={(t) => handleChange("quantity_requested", t)}
          />

          {/* REASON */}
          <TextInput
            placeholder="Reason (optional)"
            style={[styles.input, { height: 70 }]}
            multiline
            value={form.reason}
            onChangeText={(t) => handleChange("reason", t)}
          />

          {/* BUTTONS */}
          <View style={styles.row}>
            <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
              <Text style={{ color: "#fff" }}>Cancel</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
              <Text style={{ color: "#fff" }}>Send</Text>
            </TouchableOpacity>
          </View>

        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  box: {
    width: "100%",
    padding: 25,
    borderRadius: 16,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "100%",
    backgroundColor: "#f1f1f1",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  closeBtn: {
    backgroundColor: "#999",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginRight: 10,
    alignItems: "center",
  },
  sendBtn: {
    backgroundColor: "#1E88E5",
    padding: 12,
    borderRadius: 10,
    flex: 1,
    marginLeft: 10,
    alignItems: "center",
  },

  /** NEW: Fuzzy Search UI **/
  dropdown: {
    position: "absolute",
    top: 55,
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingVertical: 6,
    zIndex: 999,
    elevation: 5,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dropdownItem: {
    padding: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
});
