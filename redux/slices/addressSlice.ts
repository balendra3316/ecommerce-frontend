// Path: redux/slices/addressSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';

interface Address {
    _id: string;
    user: string;
    name: string;
    address_line1: string;
    address_line2?: string;
    city: string;
    state: string;
    pincode: string;
    phone: string;
    email?: string;
}

interface AddressState {
    addresses: Address[];
    isLoading: boolean;
    error: string | null;
}

const initialState: AddressState = {
    addresses: [],
    isLoading: false,
    error: null,
};

// --- Thunks ---
export const fetchAddresses = createAsyncThunk('address/fetch', async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get('/users/addresses');
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch addresses');
    }
});

export const addAddress = createAsyncThunk('address/add', async (addressData: Omit<Address, '_id' | 'user'>, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post('/users/addresses', addressData);
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to add address');
    }
});

export const updateAddress = createAsyncThunk('address/update', async (addressData: Partial<Address>, { rejectWithValue }) => {
    try {
        const { _id, ...updateFields } = addressData;
        const response = await axiosInstance.put(`/users/addresses/${_id}`, updateFields);
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to update address');
    }
});

export const deleteAddress = createAsyncThunk('address/delete', async (addressId: string, { rejectWithValue }) => {
    try {
        await axiosInstance.delete(`/users/addresses/${addressId}`);
        return addressId;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to delete address');
    }
});


const addressSlice = createSlice({
    name: 'address',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchAddresses.pending, (state) => { state.isLoading = true; state.error = null; })
            .addCase(fetchAddresses.fulfilled, (state, action: PayloadAction<Address[]>) => {
                state.isLoading = false;
                state.addresses = action.payload;
            })
            .addCase(fetchAddresses.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })

            .addCase(addAddress.fulfilled, (state, action: PayloadAction<Address>) => {
                state.addresses.push(action.payload);
            })
            .addCase(updateAddress.fulfilled, (state, action: PayloadAction<Address>) => {
                const index = state.addresses.findIndex(a => a._id === action.payload._id);
                if (index !== -1) {
                    state.addresses[index] = action.payload;
                }
            })
            .addCase(deleteAddress.fulfilled, (state, action: PayloadAction<string>) => {
                state.addresses = state.addresses.filter(a => a._id !== action.payload);
            });
    },
});

export default addressSlice.reducer;