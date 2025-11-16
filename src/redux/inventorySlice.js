import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import Fuse from "fuse.js/dist/fuse";

// Automatically fetch inventory
export const fetchInventory = createAsyncThunk(
  "inventory/fetchInventory",
  async () => {
    const res = await fetch("http://10.0.2.2:4000/inventory");
    const data = await res.json();
    console.log(data);
    return data.items || [];
  }
);

const inventorySlice = createSlice({
  name: "inventory",
  initialState: {
    items: [],
    fuse: null,
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        console.log("INVENTORY STORED IN REDUX:", action.payload.length, "items");
        console.log("INVENTORY STORED IN REDUX:", action.payload, "items");

        
      // Build Fuse index once items are loaded
        state.fuse = new Fuse(action.payload, {
        keys: ["Item Name"],   // search only item_name
        threshold: 0.4,        // controls fuzziness (0 exact → 1 super fuzzy)
        distance: 100,         // typo allowed within this distance
        minMatchCharLength: 1,
      });

      console.log("FUSE INDEX READY");
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default inventorySlice.reducer;
