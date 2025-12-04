// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// ✅ Get all products
// appProductsSlice.js
export const getAllProducts = createAsyncThunk('appProducts/getAllProducts', async () => {
  const res = await axios.get('http://localhost:5546/api/admin/products')
  return res.data.data // or res.data if your controller returns directly
})

export const getProducts = createAsyncThunk('appProducts/getProducts', async params => {
  const res = await axios.get('http://localhost:5546/api/admin/products', { params })
  return {
    params,
    data: res.data.data,
    totalPages: res.data.data.length
  }
})

export const getProduct = createAsyncThunk('appProducts/getProduct', async id => {
  const res = await axios.get(`http://localhost:5546/api/admin/products/${id}`)
  return res.data.data
})

export const addProduct = createAsyncThunk('appProducts/addProduct', async (product, { dispatch }) => {
  await axios.post('http://localhost:5546/api/admin/products', product)
  await dispatch(getAllProducts())
  return product
})

export const deleteProduct = createAsyncThunk(
  'appProducts/deleteProduct',
  async (id, { dispatch }) => {
    await axios.delete(`http://localhost:5546/api/admin/products/${id}`)
    await dispatch(getAllProducts()) // ✅ refresh list after delete
    return id
  }
)


export const appProductsSlice = createSlice({
  name: 'appProducts',
  initialState: {
    data: [],
    total: 1,
    params: {},
    allData: [],
    selectedProduct: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getAllProducts.fulfilled, (state, action) => {
        state.allData = action.payload
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.data = action.payload.data
        state.params = action.payload.params
        state.total = action.payload.totalPages
      })
      .addCase(getProduct.fulfilled, (state, action) => {
        state.selectedProduct = action.payload
      })
  }
})

export default appProductsSlice.reducer
