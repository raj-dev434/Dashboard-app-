'use client';

import { XappletsConnectionWizard } from '@/components/xapplets/xapplets-connection-wizard';

export default function XappletsConnectPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Connect Xapplets</h1>
        <p className="text-muted-foreground mt-1">
          Connect your Xapplets (n8n) instance to enable workflow automation
        </p>
      </div>

      <XappletsConnectionWizard />
    </div>
  );
}
