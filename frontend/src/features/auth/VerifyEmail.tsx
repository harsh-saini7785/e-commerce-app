import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useVerifyEmailQuery } from './authApi';

export const VerifyEmail: React.FC = () => {
  const { token } = useParams<{ token: string }>();

  const { data, isLoading, error, isSuccess } = useVerifyEmailQuery(token || '', {
    skip: !token,
  });

  return (
    <div className="flex items-center justify-center min-h-screen bg-muted/40">
      <Card className="w-full max-w-md text-center">
        <CardHeader>
          <CardTitle className="text-2xl font-bold tracking-tight">Email Verification</CardTitle>
          <CardDescription>
            Verifying your email address...
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="text-muted-foreground">Please wait while we verify your email.</div>
          )}
          {isSuccess && (
            <div className="text-green-600 font-medium p-4 bg-green-50 rounded-md">
              Your email has been verified successfully!
            </div>
          )}
          {error && (
            <div className="text-red-600 font-medium p-4 bg-red-50 rounded-md">
              {(error as any)?.data?.message || 'Verification failed. The link might be invalid or expired.'}
            </div>
          )}
        </CardContent>
        <CardFooter className="flex justify-center border-t p-6">
          <Link to="/login" className="w-full">
            <Button className="w-full" variant={isSuccess ? 'default' : 'outline'}>
              Go to Login
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
};
