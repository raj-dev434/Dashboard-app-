'use client';

import { Suspense } from 'react';
import { VerifyEmailForm } from '@/components/auth/verify-email-form';

function VerifyEmailContent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <VerifyEmailForm />
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
