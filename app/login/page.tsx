// app/login/page.tsx
import { Suspense } from 'react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { LoginForm } from '@/components/auth/LoginForm';
import { createClient as createServerClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function LoginPage({ searchParams }: { searchParams: { redirectedFrom?: string } }) {
  const supabase = await createServerClient();
  const { data: { session } } = await supabase.auth.getSession();

  if (session) {
    const redirectTo = searchParams.redirectedFrom || '/admin';
    redirect(redirectTo);
  }

  return (
    <AuthLayout>
      <Suspense fallback={<div className="text-white">Loading form...</div>}>
        <LoginForm/>
      </Suspense>
    </AuthLayout>
  );
}