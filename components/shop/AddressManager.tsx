// Path: components/shop/AddressManager.tsx
"use client";

import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { deleteAddress } from '@/redux/slices/addressSlice';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogDescription,
} from '@/components/ui/dialog';
import { Plus, Edit, Trash2, Loader2, Home } from 'lucide-react';
import AddressForm from './AddressForm';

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

export default function AddressManager() {
  const dispatch = useDispatch<AppDispatch>();
  const { addresses, isLoading } = useSelector((state: RootState) => state.address);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const handleDelete = async (addressId: string) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      try {
        await dispatch(deleteAddress(addressId)).unwrap();
        toast.success("Address deleted successfully.");
      } catch (error: any) {
        toast.error(error.message || "Failed to delete address.");
      }
    }
  };

  const handleOpenForm = (address: Address | null = null) => {
    setEditingAddress(address);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingAddress(null);
  };

  const AddressItem: React.FC<{ address: Address }> = ({ address }) => (
    <div className="flex flex-col space-y-1 p-3 border rounded-lg bg-card shadow-sm">
        <div className="flex justify-between items-center">
            <span className="font-semibold text-base">{address.name}</span>
            <div className="flex space-x-2">
                <Button variant="outline" size="icon-sm" onClick={() => handleOpenForm(address)}>
                    <Edit className="h-4 w-4" />
                </Button>
                <Button variant="destructive" size="icon-sm" onClick={() => handleDelete(address._id)} disabled={isLoading}>
                    <Trash2 className="h-4 w-4" />
                </Button>
            </div>
        </div>
        <p className="text-sm text-muted-foreground">
            {address.address_line1}, {address.address_line2 && `${address.address_line2}, `}
            {address.city} - {address.pincode} ({address.state})
        </p>
        <p className="text-sm">
            Mobile: {address.phone} {address.email && `| Email: ${address.email}`}
        </p>
    </div>
  );

  return (
    <div className="w-full">
      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
        <DialogTrigger asChild>
          <Button 
            variant="outline" 
            className="gap-2" 
            onClick={() => handleOpenForm(null)} 
          >
            <Plus className="h-4 w-4" /> Add New Address
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] md:max-w-[600px] overflow-y-auto max-h-[90vh]">
          <DialogHeader>
            <DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle>
            <DialogDescription>
              {editingAddress ? 'Update your saved delivery information.' : 'Enter your new delivery address details.'}
            </DialogDescription>
          </DialogHeader>
          <AddressForm initialData={editingAddress} onSuccess={handleCloseForm} />
        </DialogContent>
      </Dialog>
      
      <div className="mt-4 space-y-3">
        <h3 className="text-lg font-semibold flex items-center gap-2"><Home /> Your Saved Addresses</h3>
        {isLoading && <Loader2 className="animate-spin h-5 w-5 text-primary" />}
        {!isLoading && addresses.length === 0 ? (
            <p className="text-sm text-muted-foreground">No addresses saved yet.</p>
        ) : (
            addresses.map((address) => (
                <AddressItem key={address._id} address={address} />
            ))
        )}
      </div>
    </div>
  );
}