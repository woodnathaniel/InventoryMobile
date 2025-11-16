// // src/services/api.js
// const BASE = 'http://10.0.2.2:4000'; // or http://10.0.2.2:4000 in dev emulator

// export async function fetchInventory(q = '') {
//   try {
//     const url = q ? `${BASE}/inventory?q=${encodeURIComponent(q)}` : `${BASE}/inventory`;
//     const r = await fetch(url);
//     const json = await r.json();
//     if (json.success) return json.items;
//     return [];
//   } catch (e) {
//     console.warn('fetchInventory error', e.message);
//     return [];
//   }
// }



export const testAPI = async () => {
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