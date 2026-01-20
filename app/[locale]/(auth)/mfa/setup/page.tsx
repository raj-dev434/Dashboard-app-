import { MfaSetupForm } from '@/components/auth/mfa-setup-form';

export default function MfaSetupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <MfaSetupForm />
    </div>
  );
}
