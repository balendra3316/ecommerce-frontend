"use client";
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from '@/redux/store';
import { 
  fetchAdminProducts, 
  createProduct, 
  updateProduct, 
  deleteProduct, 
  Product // Ensure this is exported from your slice
} from '@/redux/slices/adminProductSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { unwrapResult } from '@reduxjs/toolkit';
import { Pencil, Trash2, Plus, ArrowLeft } from 'lucide-react';

export default function AdminProductsPage() {
  const dispatch = useDispatch<AppDispatch>();
  const { products, isLoading } = useSelector((state: RootState) => state.adminProducts);
  
  // View State
  const [view, setView] = useState<'list' | 'form'>('list');
  const [isEditing, setIsEditing] = useState(false);
  
  // --- TYPE FIX START ---
  // We explicitly cast the category here so TypeScript knows it's valid
  const initialFormState = {
    _id: '',
    name: '',
    category: 'T-shirt' as Product['category'], // <--- FIX IS HERE
    description: '',
    price: 0,
    stock: 0,
    image: '',
    sizes: [] as string[]
  };
  // --- TYPE FIX END ---

  const [formData, setFormData] = useState(initialFormState);

  // Available Options
  const categories = ['T-shirt', 'Hoodie', 'Shoes', 'Other'];
  const availableSizes = ['S', 'M', 'L', 'XL', 'XXL'];

  useEffect(() => {
    dispatch(fetchAdminProducts());
  }, [dispatch]);

  // Handlers
  const handleEditClick = (product: Product) => {
    setFormData({ ...product });
    setIsEditing(true);
    setView('form');
  };

  const handleAddNewClick = () => {
    setFormData(initialFormState);
    setIsEditing(false);
    setView('form');
  };

  const handleDeleteClick = async (id: string) => {
    if(!confirm("Are you sure you want to delete this product?")) return;
    try {
      await dispatch(deleteProduct(id)).then(unwrapResult);
      toast.success("Product deleted successfully");
    } catch (err: any) {
      toast.error(err.message || "Failed to delete");
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (isEditing) {
        // We pass the full formData object which now matches Partial<Product>
        await dispatch(updateProduct({ id: formData._id, data: formData })).then(unwrapResult);
        toast.success("Product updated successfully");
      } else {
        // Remove _id for new creation to avoid sending empty string ID to backend
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { _id, ...newProduct } = formData;
        await dispatch(createProduct(newProduct)).then(unwrapResult);
        toast.success("Product created successfully");
      }
      setView('list');
    } catch (err: any) {
      toast.error(err.message || "Operation failed");
    }
  };

  const handleSizeChange = (size: string) => {
    setFormData(prev => {
      if (prev.sizes.includes(size)) {
        return { ...prev, sizes: prev.sizes.filter(s => s !== size) };
      } else {
        return { ...prev, sizes: [...prev.sizes, size] };
      }
    });
  };

  // Render Form View
  if (view === 'form') {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setView('list')}>
              <ArrowLeft className="w-4 h-4" />
            </Button>
            <CardTitle>{isEditing ? 'Edit Product' : 'Add New Product'}</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleFormSubmit} className="space-y-4">
            <div className="grid gap-2">
              <Label>Product Name</Label>
              <Input 
                value={formData.name} 
                onChange={e => setFormData({...formData, name: e.target.value})} 
                required 
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="grid gap-2">
                <Label>Category</Label>
                <select 
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                  value={formData.category}
                  // We cast the value back to the specific category type
                  onChange={e => setFormData({...formData, category: e.target.value as Product['category']})}
                >
                  {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>
              <div className="grid gap-2">
                <Label>Stock</Label>
                <Input 
                  type="number" 
                  value={formData.stock} 
                  onChange={e => setFormData({...formData, stock: Number(e.target.value)})} 
                  required 
                />
              </div>
            </div>

            <div className="grid gap-2">
              <Label>Price (₹)</Label>
              <Input 
                type="number" 
                value={formData.price} 
                onChange={e => setFormData({...formData, price: Number(e.target.value)})} 
                required 
              />
            </div>

            <div className="grid gap-2">
              <Label>Image URL</Label>
              <Input 
                value={formData.image} 
                onChange={e => setFormData({...formData, image: e.target.value})} 
                required 
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="grid gap-2">
              <Label>Description</Label>
              <textarea 
                className="flex min-h-[80px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                value={formData.description} 
                onChange={e => setFormData({...formData, description: e.target.value})} 
                required 
              />
            </div>

            <div className="grid gap-2">
              <Label>Sizes</Label>
              <div className="flex gap-4 flex-wrap">
                {availableSizes.map(size => (
                  <label key={size} className="flex items-center gap-2 border p-2 rounded cursor-pointer hover:bg-accent">
                    <input 
                      type="checkbox" 
                      checked={formData.sizes.includes(size)}
                      onChange={() => handleSizeChange(size)}
                    />
                    <span className="text-sm font-medium">{size}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Saving...' : (isEditing ? 'Update Product' : 'Create Product')}
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }

  // Render List View
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Products</h1>
        <Button onClick={handleAddNewClick} className="gap-2">
          <Plus className="w-4 h-4" /> Add Product
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <Card key={product._id} className="overflow-hidden">
            <div className="aspect-video w-full relative bg-gray-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/600x400?text=No+Image';
                }}
              />
            </div>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h3 className="font-semibold truncate w-32" title={product.name}>{product.name}</h3>
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold">₹{product.price}</p>
                  <p className={`text-xs ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    Stock: {product.stock}
                  </p>
                </div>
              </div>
              
              <div className="flex gap-2 mt-4">
                <Button variant="outline" size="sm" className="flex-1 gap-2" onClick={() => handleEditClick(product)}>
                  <Pencil className="w-3 h-3" /> Edit
                </Button>
                <Button variant="destructive" size="sm" className="flex-1 gap-2" onClick={() => handleDeleteClick(product._id)}>
                  <Trash2 className="w-3 h-3" /> Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {products.length === 0 && !isLoading && (
          <p className="col-span-full text-center text-muted-foreground py-10">No products found.</p>
        )}
      </div>
    </div>
  );
}