'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Briefcase, Loader2 } from 'lucide-react';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/firebase';
import { 
  initiateAnonymousSignIn, 
  initiateEmailSignUp, 
  initiateEmailSignIn 
} from '@/firebase/non-blocking-login';
import { FirebaseError } from 'firebase/app';

const formSchema = z.object({
  email: z.string().email({ message: 'Invalid email address.' }),
  password: z.string().min(6, { message: 'Password must be at least 6 characters.' }),
});

type UserFormValue = z.infer<typeof formSchema>;

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSigningUp, setIsSigningUp] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const auth = useAuth();

  const form = useForm<UserFormValue>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });
  
  const handleAuthError = (error: any) => {
    let title = 'An unexpected error occurred.';
    let description = 'Please try again.';

    if (error instanceof FirebaseError) {
        switch (error.code) {
            case 'auth/user-not-found':
            case 'auth/wrong-password':
            case 'auth/invalid-credential':
                title = 'Invalid Credentials';
                description = 'The email or password you entered is incorrect.';
                break;
            case 'auth/email-already-in-use':
                title = 'Email Already in Use';
                description = 'This email is already registered. Please sign in or use a different email.';
                break;
            case 'auth/weak-password':
                title = 'Weak Password';
                description = 'The password should be at least 6 characters long.';
                break;
            case 'auth/invalid-email':
                title = 'Invalid Email';
                description = 'Please enter a valid email address.';
                break;
            default:
                title = 'Authentication Error';
                description = error.message;
                break;
        }
    }

    toast({
        variant: 'destructive',
        title: title,
        description: description,
    });
  }

  const onSubmit = async (data: UserFormValue) => {
    setIsLoading(true);
    try {
      if (isSigningUp) {
        await initiateEmailSignUp(auth, data.email, data.password);
      } else {
        await initiateEmailSignIn(auth, data.email, data.password);
      }
      // Non-blocking sign-in doesn't immediately update auth state.
      // We rely on the onAuthStateChanged listener in the layout to redirect.
      // For a better UX, we can optimistically redirect, but for now we wait for the listener.
      // A short delay can give time for the listener to fire.
      setTimeout(() => {
        if (!auth.currentUser) {
            // This part is tricky because we don't get direct feedback.
            // The error is caught by onAuthStateChanged listener.
            // For now, we will handle specific sign-in errors in the catch block
            // which gets populated from the non-blocking calls now.
        }
         router.push('/dashboard');
      }, 1000); // 1-second delay
    } catch (error: any) {
      handleAuthError(error);
    } finally {
      // With non-blocking calls, we might want to stop the loader sooner,
      // but to give user feedback, we can leave it until an error is shown or page redirects.
      // A more sophisticated approach would involve listening to auth state here.
      // For now, let's stop loading on error.
      if (!auth.currentUser) {
        setIsLoading(false);
      }
    }
  };

  const handleAnonymousSignIn = async () => {
    setIsLoading(true);
    try {
      await initiateAnonymousSignIn(auth);
      router.push('/dashboard');
    } catch (error: any) {
      handleAuthError(error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="mb-4 flex justify-center">
            <Link href="/" className="flex items-center gap-2 text-primary">
              <Briefcase className="h-8 w-8" />
              <h1 className="text-2xl font-bold font-headline">IntegraCRM</h1>
            </Link>
          </div>
          <CardTitle className="text-2xl">{isSigningUp ? 'Create an Account' : 'Sign In'}</CardTitle>
          <CardDescription>Enter your credentials to access your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="m@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : isSigningUp ? 'Sign Up' : 'Sign In'}
              </Button>
            </form>
          </Form>

          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          
          <Button variant="outline" className="w-full" onClick={handleAnonymousSignIn} disabled={isLoading}>
            {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Sign in Anonymously'}
          </Button>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            {isSigningUp ? 'Already have an account?' : "Don't have an account?"}{' '}
            <button onClick={() => setIsSigningUp(!isSigningUp)} className="font-medium text-primary hover:underline">
              {isSigningUp ? 'Sign In' : 'Sign Up'}
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
