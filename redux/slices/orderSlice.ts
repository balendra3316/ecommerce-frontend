// Path: redux/slices/orderSlice.ts
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import axiosInstance from '@/lib/axios';
import { toast } from 'sonner';

interface OrderItem {
    product: string; 
    name: string;
    image: string;
    price: number;
    quantity: number;
    size: string;
}

interface Order {
    _id: string;
    orderStatus: 'New' | 'Packed' | 'Shipped' | 'Delivered' | 'Cancelled';
    totalAmount: number;
    paymentMethod: string;
    orderItems: OrderItem[];
    createdAt: string;
    shippingAddress: any; 
    billingAddress: any;
    paymentDetails: any;
}




interface OrderPayload {
    orderItems: any[]; // Cart items
    totalAmount: number;
    shippingAddress: any;
    billingAddress: any;
}

interface OrderState {
    razorpayDetails: any | null; // For payment initiation
    currentOrder: any | null; 
    userOrders: Order[];   // Final placed order details
    isLoading: boolean;
    error: string | null;
}

const initialState: OrderState = {
    razorpayDetails: null,
    currentOrder: null,
    userOrders: [],
    isLoading: false,
    error: null,
};


export const fetchUserOrders = createAsyncThunk('order/fetchUserOrders', async (_, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.get('/orders/my-orders');
        return response.data.data;
    } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || 'Failed to fetch user orders');
    }
});


export const createPaymentOrder = createAsyncThunk('order/createPayment', async (payload: OrderPayload, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post('/orders/razorpay', payload);
        return response.data.data;
    } catch (error: any) {
        toast.error("Payment Initiation Failed", {
            description: error.response?.data?.message || 'Could not start payment process.',
        });
        return rejectWithValue(error.response?.data?.message || 'Payment initiation failed');
    }
});

// 2. Complete Order after successful Razorpay payment
export const razorpayPaymentSuccess = createAsyncThunk('order/paymentSuccess', async (paymentData: any, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post('/orders/payment-success', paymentData);
        toast.success("Online Payment Successful", {
            description: "Your order has been placed and payment confirmed.",
        });
        return response.data.data;
    } catch (error: any) {
        // This rejection handles verification/server-side errors AFTER client payment is done
        return rejectWithValue(error.response?.data?.message || 'Payment verification failed on server.');
    }
});

// 3. Place COD Order
export const placeCODOrder = createAsyncThunk('order/placeCOD', async (payload: OrderPayload, { rejectWithValue }) => {
    try {
        const response = await axiosInstance.post('/orders/cod', payload);
        toast.success("COD Order Placed", {
            description: "Your order has been placed successfully.",
        });
        return response.data.data;
    } catch (error: any) {
        toast.error("COD Order Failed", {
            description: error.response?.data?.message || 'Could not place COD order.',
        });
        return rejectWithValue(error.response?.data?.message || 'COD order failed');
    }
});


const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        clearOrderState: (state) => {
            state.razorpayDetails = null;
            state.currentOrder = null;
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        builder
              .addCase(fetchUserOrders.pending, (state) => { state.isLoading = true; state.error = null; })
            .addCase(fetchUserOrders.fulfilled, (state, action: PayloadAction<Order[]>) => {
                state.isLoading = false;
                state.userOrders = action.payload; // <-- Save fetched orders
            })
            .addCase(fetchUserOrders.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; state.userOrders = []; })

            // Create Payment Order
            .addCase(createPaymentOrder.pending, (state) => { state.isLoading = true; state.error = null; })
            .addCase(createPaymentOrder.fulfilled, (state, action) => {
                state.isLoading = false;
                state.razorpayDetails = action.payload; // Contains Razorpay order ID, amount, etc.
            })
            .addCase(createPaymentOrder.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })

            // Razorpay Payment Success (Final step)
            .addCase(razorpayPaymentSuccess.pending, (state) => { state.isLoading = true; state.error = null; })
            .addCase(razorpayPaymentSuccess.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentOrder = action.payload;
            })
            .addCase(razorpayPaymentSuccess.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; })

            // Place COD Order
            .addCase(placeCODOrder.pending, (state) => { state.isLoading = true; state.error = null; })
            .addCase(placeCODOrder.fulfilled, (state, action) => {
                state.isLoading = false;
                state.currentOrder = action.payload;
            })
            .addCase(placeCODOrder.rejected, (state, action) => { state.isLoading = false; state.error = action.payload as string; });
    },
});

export const { clearOrderState } = orderSlice.actions;
export default orderSlice.reducer;