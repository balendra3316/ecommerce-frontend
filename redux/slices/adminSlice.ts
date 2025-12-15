import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';

interface Admin {
  _id: string;
  email: string;
  role: string;
}

interface AdminState {
  admin: Admin | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AdminState = {
  admin: null,
  isAuthenticated: false,
  isLoading: true, // Start true to check auth on load
  error: null,
};

// Admin Login
export const loginAdmin = createAsyncThunk('admin/login', async (credentials: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/admin/login', credentials);
    return response.data.data;
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || 'Login failed');
  }
});

// Get Current Admin (Auto Login)
export const loadAdmin = createAsyncThunk('admin/load', async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get('/admin/me');
    return response.data.data;
  } catch (error: any) {
    return rejectWithValue('Not authorized');
  }
});

// Logout
export const logoutAdmin = createAsyncThunk('admin/logout', async (_, { rejectWithValue }) => {
  try {
    await axiosInstance.get('/admin/logout');
  } catch (error: any) {
    return rejectWithValue('Logout failed');
  }
});

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginAdmin.pending, (state) => { state.isLoading = true; state.error = null; })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.admin = action.payload;
      })
      .addCase(loginAdmin.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Load Admin
      .addCase(loadAdmin.pending, (state) => { state.isLoading = true; })
      .addCase(loadAdmin.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.admin = action.payload;
      })
      .addCase(loadAdmin.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.admin = null;
      })
      // Logout
      .addCase(logoutAdmin.fulfilled, (state) => {
        state.admin = null;
        state.isAuthenticated = false;
      });
  },
});

export default adminSlice.reducer;