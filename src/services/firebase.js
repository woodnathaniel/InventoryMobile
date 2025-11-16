import firestore from '@react-native-firebase/firestore';
import app from '@react-native-firebase/app';
// Firestore reference
export const db = firestore();
firestore().settings({ persistence: false });

// create request document
export const createStockRequest = async (request) => {
  console.log('DB', db);
     
  
  try {
    const newDoc1 = await db.collection("stock_requests")
    const newDoc = await db.collection("stock_requests").add({
      ...request,
      status: "pending",
      created_at: firestore.FieldValue.serverTimestamp(),
    });

    return { success: true, id: newDoc.id };
  } catch (e) {
    console.log("Error creating stock request:", e);
    return { success: false, error: e.message };
  }
};


export const testRaw = async () => {
  console.log("testing raw api reached");
   
  
  try {
    await firestore().collection("test_raw").add({
      name: "raw test",
      created_at: firestore.FieldValue.serverTimestamp(),
    });
    console.log("✅ RAW WRITE OK");
  } catch (e) {
    console.log("❌ RAW WRITE ERROR:", e);
  }
};


export const getAllRequests = async () => {
  console.log("get all requests api called");
  
  try {
    const snapshot = await firestore()
      .collection("stock_requests")
      .orderBy("created_at", "desc")
      .get();

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
console.log("✅ getAllRequests OK:", data);
    return { success: true, data };
    
  } catch (e) {
    console.log("❌ ERROR getAllRequests:", e);
    return { success: false, error: e.message };
  }
};

// real-time listener
export const listenToMyRequests = (userId, callback) => {
  return db
    .collection("stock_requests")
    .where("requester_id", "==", userId)
    .orderBy("created_at", "desc")
    .onSnapshot(callback);
};




// import {
//   getFirestore,
//   collection,
//   addDoc,
//   serverTimestamp,
//   query,
//   where,
//   orderBy,
//   onSnapshot,
// } from '@react-native-firebase/firestore';

// // Firestore instance
// export const db = getFirestore();

// // ✅ Create stock request
// export const createStockRequest = async (request) => {
//   try {
//     const newDoc = await addDoc(
//       collection(db, "stock_requests"),
//       {
//         ...request,
//         status: "pending",
//         created_at: serverTimestamp(),
//       }
//     );

//     return { success: true, id: newDoc.id };
//   } catch (e) {
//     console.log("Error creating stock request:", e);
//     return { success: false, error: e.message };
//   }
// };

// // ✅ Real-time listener
// export const listenToMyRequests = (userId, callback) => {
//   const q = query(
//     collection(db, "stock_requests"),
//     where("requester_id", "==", userId),
//     orderBy("created_at", "desc")
//   );

//   return onSnapshot(q, callback);
// };
