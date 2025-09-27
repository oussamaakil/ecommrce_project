import axios from "axios";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";



const initialState = {
  isLoading: false,
  productList: [],
};

export const addNewProduct = createAsyncThunk(
  "/products/addnewproduct",
  async (FormData) => {
    const result = await axios.post(
      "http://localhost:3001/api/admin/products/add",
      FormData,
      {
        headers: {
          "Content-type": "application/json",
        },
      }
    );
    return result.data;
  }
);

export const updateProduct = createAsyncThunk(
  "/products/updateproduct",
  async ({ id, formData }) => {
    const result = await axios.put(
      `http://localhost:3001/api/admin/products/edit/${id}`,
      formData,
      {
        headers: {
          "Content-type": "application/json",
        },
      }
    );
    return result.data;
  }
);

export const deleteProduct = createAsyncThunk(
  "/products/deleteproduct",
  async ({ id }) => {
    const result = await axios.delete(
      `http://localhost:3001/api/admin/products/delete/${id}`
    );
    return result.data;
  }
);

export const getProductsList = createAsyncThunk(
  "/products/addnewproduct",
  async () => {
    const result = await axios.get(
      "http://localhost:3001/api/admin/products/get"
    );
    return result.data;
  }
);

const adminProductSlice = createSlice({
  name: "adminProductSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getProductsList.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getProductsList.fulfilled, (state, action) => {
        console.log(action.payload);
        state.isLoading = true;
        state.productList = action.payload.data;
      })
      .addCase(getProductsList.rejected, (state) => {
        state.isLoading = false;
        state.productList = [];
      });
  },
});

export default adminProductSlice.reducer;
