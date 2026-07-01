import React from 'react';
import { useGetProductsQuery } from '../features/products/productApi';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useDispatch } from 'react-redux';
import { logout } from '../features/auth/authSlice';
import { useLogoutMutation } from '../features/auth/authApi';

export const Home: React.FC = () => {
  const { data: response, isLoading, error } = useGetProductsQuery({});
  const [logoutApi] = useLogoutMutation();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      await logoutApi({}).unwrap();
      dispatch(logout());
    } catch (err) {
      console.error('Logout failed:', err);
    }
  };

  if (isLoading) return <div className="p-8 text-center">Loading products...</div>;
  if (error) return <div className="p-8 text-center text-red-500">Error loading products</div>;

  const products = response?.data || [];

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="bg-background border-b px-8 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">E-Commerce</h1>
        <Button variant="outline" onClick={handleLogout}>Logout</Button>
      </header>
      
      <main className="p-8">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product: any) => (
            <Card key={product._id} className="flex flex-col">
              <CardHeader>
                <CardTitle>{product.name}</CardTitle>
                <CardDescription className="line-clamp-2">{product.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <div className="aspect-square bg-muted rounded-md mb-4 flex items-center justify-center text-muted-foreground">
                  {product.images?.[0] ? (
                    <img src={product.images[0]} alt={product.name} className="object-cover w-full h-full rounded-md" />
                  ) : (
                    <span>No Image</span>
                  )}
                </div>
                <div className="font-bold text-lg">${product.price.toFixed(2)}</div>
              </CardContent>
              <CardFooter>
                <Button className="w-full">Add to Cart</Button>
              </CardFooter>
            </Card>
          ))}
          {products.length === 0 && (
            <div className="col-span-full text-center text-muted-foreground py-12">
              No products found. Start by adding some in the backend.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
