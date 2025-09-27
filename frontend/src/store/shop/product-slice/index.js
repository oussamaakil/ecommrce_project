import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  isLoading: false,
  productList: [],
  productDetails: null,
};

export const fetchProductDetails = createAsyncThunk(
  "/products/fetchProductDetails",
  async (id) => {
    const result = await axios.get(
      `http://localhost:3001/api/shop/products/get/${id}`
    );
    return result.data;
  }
);

export const fetchAllFilterdProduct = createAsyncThunk(
  "/products/fetchFilterdProduct",
  async ({ filterParams, sortParams }) => {
    const query = new URLSearchParams({
      ...filterParams,
      sortBy: sortParams,
    });
    const result = await axios.get(
      `http://localhost:3001/api/shop/products/get?${query}`
    );
    return result.data;
  }
);

const shoppingProductSlice = createSlice({
  name: "shoppingProductSlice",
  initialState,
  reducers: {
     setProductDetails: (state,) => {
      state.productDetails = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllFilterdProduct.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchAllFilterdProduct.fulfilled, (state, action) => {
        console.log(action.payload);

        (state.isLoading = false), (state.productList = action.payload.data);
      })
      .addCase(fetchAllFilterdProduct.rejected, (state) => {
        state.isLoading = false;
      })
      .addCase(fetchProductDetails.pending, (state) => {
        state.isLoading = true;
          state.productDetails = null;
      })
      .addCase(fetchProductDetails.fulfilled, (state, action) => {
        state.isLoading = false;
        state.productDetails = action.payload.data;
      })
      .addCase(fetchProductDetails.rejected, (state) => {
        state.isLoading = false;
        state.productDetails = null;
      });
  },
});

export const {setProductDetails} = shoppingProductSlice.actions

export default shoppingProductSlice.reducer;
