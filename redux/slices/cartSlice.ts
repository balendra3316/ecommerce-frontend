// Path: redux/slices/cartSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';

// Define the cart types based on the backend model
interface CartItem {
    product: string; // Product ID
    name: string;
    image: string;
    price: number;
    quantity: number;
    size: string;
}

interface Cart {
    _id: string;
    user: string; // User ID
    items: CartItem[];
    totalPrice: number;
}

interface CartState {
    currentCart: Cart | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: CartState = {
    currentCart: null,
    isLoading: false,
    error: null,
};

// Async Thunks
export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
    try {
        // GET /api/users/cart (Protected)
        const response = await axiosInstance.get('/users/cart');
        return response.data.data;
    } catch (error: any) {
        // We do not reject on 401/404, just return null state, as user may not have a cart yet.
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch cart');
    }
});

// Used for adding/updating item in cart
export const updateCartItem = createAsyncThunk('cart/updateItem', async (itemData: { productId: string, quantity: number, size: string, colour?: string }, { dispatch, rejectWithValue }) => {
    try {
        // POST /api/users/cart (Protected)
        const response = await axiosInstance.post('/users/cart', itemData);
        // Dispatch fetchCart to get the full updated cart, including populated fields if necessary
        dispatch(fetchCart()); 
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to update cart');
    }
});

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        clearCartState: (state) => {
            state.currentCart = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch Cart
            .addCase(fetchCart.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchCart.fulfilled, (state, action: PayloadAction<Cart>) => {
                state.isLoading = false;
                state.currentCart = action.payload;
            })
            .addCase(fetchCart.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                state.currentCart = null;
            })
             // Update/Add Cart Item - uses separate logic to handle success/failure
            .addCase(updateCartItem.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateCartItem.fulfilled, (state) => {
                state.isLoading = false;
            })
            .addCase(updateCartItem.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
            });
    },
});

export const { clearCartState } = cartSlice.actions;
export default cartSlice.reducer;