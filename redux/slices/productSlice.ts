// Path: redux/slices/productSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';

// Define the core types based on the backend model
interface Product {
    _id: string;
    name: string;
    category: string;
    description: string;
    price: number;
    stock: number;
    sizes: string[];
    colour: string;
    image: string;
}

interface ProductState {
    allProducts: Product[];
    selectedProduct: Product | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: ProductState = {
    allProducts: [],
    selectedProduct: null,
    isLoading: false,
    error: null,
};

// Async Thunks
export const fetchAllProducts = createAsyncThunk('product/fetchAll', async (_, { rejectWithValue }) => {
    try {
        // GET /api/products is the public route
        const response = await axiosInstance.get('/products');
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response.data.message || 'Failed to fetch products');
    }
});

export const fetchProductDetails = createAsyncThunk('product/fetchDetails', async (productId: string, { rejectWithValue }) => {
    try {
        // GET /api/products/:id
        const response = await axiosInstance.get(`/products/${productId}`);
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response.data.message || 'Failed to fetch product details');
    }
});

const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        clearProductDetails: (state) => {
            state.selectedProduct = null;
        }
    },
    extraReducers: (builder) => {
        builder
            // Fetch All Products
            .addCase(fetchAllProducts.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(fetchAllProducts.fulfilled, (state, action) => {
                state.isLoading = false;
                state.allProducts = action.payload;
            })
            .addCase(fetchAllProducts.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                state.allProducts = [];
            })
            // Fetch Product Details
            .addCase(fetchProductDetails.pending, (state) => {
                state.isLoading = true;
                state.selectedProduct = null;
                state.error = null;
            })
            .addCase(fetchProductDetails.fulfilled, (state, action) => {
                state.isLoading = false;
                state.selectedProduct = action.payload;
            })
            .addCase(fetchProductDetails.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                state.selectedProduct = null;
            });
    },
});

export const { clearProductDetails } = productSlice.actions;
export default productSlice.reducer;