// ** Redux Imports
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// ✅ Get all users
export const getAllUsers = createAsyncThunk('appUsers/getAllUsers', async () => {
  const res = await axios.get('http://localhost:5546/api/admin/users')
  return res.data.users // adjust based on your controller's response
})

// ✅ Get users (with params like pagination/filter)
export const getUsers = createAsyncThunk('appUsers/getUsers', async params => {
  const res = await axios.get('http://localhost:5546/api/admin/users', { params })
  // backend returns { status: true, total, users }
  return {
    params,
    data: res.data.users,
    total: res.data.total
  }
})

// ✅ Get single user
export const getUser = createAsyncThunk('appUsers/getUser', async id => {
  const res = await axios.get(`http://localhost:5546/api/admin/users/${id}`)
  return res.data.user
})

// ✅ Add user
export const addUser = createAsyncThunk(
  'appUsers/addUser',
  async (user, { dispatch }) => {
    const res = await axios.post(
      'http://localhost:5546/api/admin/users/register',
      user, // must be JSON
      { headers: { 'Content-Type': 'application/json' } } // add this
    )
    await dispatch(getAllUsers())
    // return server response (e.g. { status, message, user })
    return res.data
  }
)

// ✅ Delete user
export const deleteUser = createAsyncThunk(
  'appUsers/deleteUser',
  async (id, { dispatch }) => {
    await axios.delete(`http://localhost:5546/api/admin/users/${id}`)
    await dispatch(getAllUsers()) // refresh list after delete
    return id
  }
)

export const appUsersSlice = createSlice({
  name: 'appUsers',
  initialState: {
    data: [],
    total: 1,
    params: {},
    allData: [],
    selectedUser: null
  },
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.allData = action.payload
      })
      .addCase(getUsers.fulfilled, (state, action) => {
        state.data = action.payload.data
        state.params = action.payload.params
        // total is the total count of matching users returned by backend
        state.total = action.payload.total
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.selectedUser = action.payload
      })
  }
})

export default appUsersSlice.reducer
