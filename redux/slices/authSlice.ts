import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';
//import { useToast } from '@/components/ui/sooner';

// Define types for user and state
interface User {
  _id: string;
  name: string;
  email: string;
  isVerified: boolean;
  currentStreak:number
  subscription: {
    status: 'none' | 'active' | 'expired';
    endDate?: Date;
  };
  // Add other user fields as needed
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
};

// Async Thunks
export const registerUser = createAsyncThunk('auth/registerUser', async (userData: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/register', userData);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response.data.message || 'Registration failed');
  }
});

export const verifyRegistrationOtp = createAsyncThunk('auth/verifyRegistrationOtp', async (otpData: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/verify-registration', otpData);
    return response.data.user;
  } catch (error: any) {
    return rejectWithValue(error.response.data.message || 'OTP verification failed');
  }
});

export const loginUser = createAsyncThunk('auth/loginUser', async (loginData: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/login', loginData);
    return response.data.user;
  } catch (error: any) {
    return rejectWithValue(error.response.data.message || 'Login failed');
  }
});

export const forgotPassword = createAsyncThunk('auth/forgotPassword', async (emailData: any, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post('/auth/forgot-password', emailData);
    return response.data;
  } catch (error: any) {
    return rejectWithValue(error.response.data.message || 'Failed to send OTP');
  }
});

export const resetPassword = createAsyncThunk('auth/resetPassword', async (resetData: any, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post('/auth/reset-password', resetData);
      return response.data.user;
    } catch (error: any) {
      return rejectWithValue(error.response.data.message || 'Password reset failed');
    }
  });



export const getMe = createAsyncThunk('auth/getMe', async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get('/auth/me');
        return response.data.data; // The user object is nested in 'data'
    } catch (error: any) {
        return rejectWithValue(error.response.data.message || 'Session expired');
    }
});

export const logoutUser = createAsyncThunk('auth/logoutUser', async (_, { rejectWithValue }) => {
    try {
        await axiosInstance.get('/auth/logout');
    } catch (error: any) {
        return rejectWithValue('Logout failed');
    }
});







const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(registerUser.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Verify OTP
      .addCase(verifyRegistrationOtp.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(verifyRegistrationOtp.fulfilled, (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(verifyRegistrationOtp.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loginUser.fulfilled, (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(forgotPassword.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.error = action.payload;
      })
       // Reset Password
       .addCase(resetPassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(resetPassword.fulfilled, (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(resetPassword.rejected, (state, action: PayloadAction<any>) => {
        state.isLoading = false;
        state.error = action.payload;
      })

       .addCase(getMe.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getMe.fulfilled, (state, action: PayloadAction<User>) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload;
      })
      .addCase(getMe.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
      })

      // --- ADD LOGIC FOR logoutUser ---
      .addCase(logoutUser.fulfilled, (state) => {
        // The synchronous logout reducer will handle state changes
      });


  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;