'use client';

import { useTranslations } from 'next-intl';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, XCircle, AlertTriangle } from 'lucide-react';
import type { SiteHealth } from '@/lib/api/types';

interface SiteHealthDisplayProps {
  health: SiteHealth;
}

export function SiteHealthDisplay({ health }: SiteHealthDisplayProps) {
  const t = useTranslations('sites');

  const getHealthColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getHealthVariant = (score: number): 'default' | 'secondary' | 'destructive' => {
    if (score >= 80) return 'default';
    if (score >= 60) return 'secondary';
    return 'destructive';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('health.title')}</CardTitle>
        <CardDescription>{t('health.description')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Health Score */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">{t('health.score')}</span>
            <span className={`text-2xl font-bold ${getHealthColor(health.score)}`}>
              {health.score}%
            </span>
          </div>
          <Progress value={health.score} className="h-2" />
        </div>

        {/* WordPress Version */}
        {health.wordpress_version && (
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">{t('health.wordpressVersion')}</span>
              <Badge variant="outline">{health.wordpress_version}</Badge>
            </div>
          </div>
        )}

        {/* Plugins */}
        {health.plugins && health.plugins.length > 0 && (
          <div>
            <h4 className="text-sm font-medium mb-3">{t('health.plugins')}</h4>
            <div className="space-y-2">
              {health.plugins.slice(0, 5).map((plugin, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 rounded-lg border"
                >
                  <div className="flex-1">
                    <div className="text-sm font-medium">{plugin.name}</div>
                    <div className="text-xs text-muted-foreground">v{plugin.version}</div>
                  </div>
                  <Badge
                    variant={
                      plugin.status === 'active'
                        ? 'default'
                        : plugin.status === 'update_available'
                        ? 'secondary'
                        : 'outline'
                    }
                  >
                    {plugin.status === 'active' && (
                      <CheckCircle2 className="h-3 w-3 mr-1" />
                    )}
                    {plugin.status === 'update_available' && (
                      <AlertTriangle className="h-3 w-3 mr-1" />
                    )}
                    {plugin.status === 'inactive' && <XCircle className="h-3 w-3 mr-1" />}
                    {t(`health.pluginStatus.${plugin.status}`)}
                  </Badge>
                </div>
              ))}
              {health.plugins.length > 5 && (
                <p className="text-xs text-muted-foreground text-center pt-2">
                  {t('health.andMore', { count: health.plugins.length - 5 })}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Last Check */}
        {health.last_check && (
          <div className="text-xs text-muted-foreground">
            {t('health.lastCheck')}: {new Date(health.last_check).toLocaleString()}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
