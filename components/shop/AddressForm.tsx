// Path: components/shop/AddressForm.tsx
"use client";

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { addAddress, updateAddress } from '@/redux/slices/addressSlice';
import { toast } from 'sonner';

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

// Schema for Address
const addressSchema = z.object({
  name: z.string().min(2, "Name is required."),
  address_line1: z.string().min(5, "Address Line 1 is required."),
  address_line2: z.string().optional(),
  city: z.string().min(2, "City is required."),
  state: z.string().min(2, "State is required."),
  pincode: z.string().min(6, "Pincode must be 6 digits.").max(6, "Pincode must be 6 digits."),
  phone: z.string().min(10, "Phone number must be 10 digits.").max(10, "Phone number must be 10 digits."),
  email: z.string().email("Invalid email").optional().or(z.literal('')),
});

type AddressFormValues = z.infer<typeof addressSchema>;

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

interface AddressFormProps {
  initialData?: Address | null;
  onSuccess: () => void;
}

export default function AddressForm({ initialData, onSuccess }: AddressFormProps) {
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading: isAddressLoading } = useSelector((state: RootState) => state.address);
  const isEditing = !!initialData;

  const form = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      name: initialData?.name || "",
      address_line1: initialData?.address_line1 || "",
      address_line2: initialData?.address_line2 || "",
      city: initialData?.city || "",
      state: initialData?.state || "",
      pincode: initialData?.pincode || "",
      phone: initialData?.phone || "",
      email: initialData?.email || "",
    },
  });

  const onSubmit = async (values: AddressFormValues) => {
    try {
      if (isEditing && initialData) {
        // Update existing address
        await dispatch(updateAddress({ ...values, _id: initialData._id })).unwrap();
        toast.success("Address updated successfully!");
      } else {
        // Create new address
        await dispatch(addAddress(values)).unwrap();
        toast.success("New address saved successfully!");
      }
      onSuccess(); // Close the dialog/sheet
    } catch (error: any) {
    
    
  toast.error("Error saving address:", {
    description: error,
  });
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Recipient Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Mobile Number</FormLabel>
                <FormControl>
                  <Input type="tel" placeholder="9876543210" {...field} maxLength={10} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email (Optional)</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="email@example.com" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="address_line1"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address Line 1</FormLabel>
              <FormControl>
                <Input placeholder="House/Flat No, Building/Street Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="address_line2"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Address Line 2 (Landmark)</FormLabel>
              <FormControl>
                <Input placeholder="Near XYZ Bank (Optional)" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <FormField
            control={form.control}
            name="city"
            render={({ field }) => (
              <FormItem>
                <FormLabel>City</FormLabel>
                <FormControl>
                  <Input placeholder="City Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="state"
            render={({ field }) => (
              <FormItem>
                <FormLabel>State</FormLabel>
                <FormControl>
                  <Input placeholder="State Name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="pincode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Pincode</FormLabel>
                <FormControl>
                  <Input placeholder="123456" {...field} maxLength={6} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" className="w-full mt-6" disabled={isAddressLoading}>
          {isAddressLoading ? (
            <Loader2 className="animate-spin h-4 w-4 mr-2" />
          ) : isEditing ? (
            'Save Changes'
          ) : (
            'Add New Address'
          )}
        </Button>
      </form>
    </Form>
  );
}