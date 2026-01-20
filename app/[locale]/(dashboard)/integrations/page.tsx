import { IntegrationsList } from '@/components/integrations/integrations-list';

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Integrations</h1>
        <p className="text-muted-foreground">
          Connect your analytics, SEO, and other tools to get better insights
        </p>
      </div>
      <IntegrationsList />
    </div>
  );
}
