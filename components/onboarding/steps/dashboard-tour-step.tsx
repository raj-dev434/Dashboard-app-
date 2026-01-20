'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { LayoutDashboard, Globe, FileText, Lightbulb, BarChart3, Settings } from 'lucide-react';

interface DashboardTourStepProps {
  onComplete: () => void;
}

export function DashboardTourStep({ onComplete }: DashboardTourStepProps) {
  const features = [
    {
      icon: LayoutDashboard,
      title: 'Dashboard',
      description: 'Overview of all your sites, content, and insights in one place',
    },
    {
      icon: Globe,
      title: 'Sites',
      description: 'Manage all your WordPress sites, monitor health, and track performance',
    },
    {
      icon: FileText,
      title: 'Content',
      description: 'Create, manage, and publish content with AI-powered assistance',
    },
    {
      icon: Lightbulb,
      title: 'Insights',
      description: 'Get AI-generated recommendations for content and SEO improvements',
    },
    {
      icon: BarChart3,
      title: 'Reports',
      description: 'View detailed analytics and performance reports for your sites',
    },
    {
      icon: Settings,
      title: 'Settings',
      description: 'Configure your account, sites, and integration preferences',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Welcome to Your Dashboard!</h2>
        <p className="text-muted-foreground">
          Here's a quick overview of what you can do with WestWP
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Card key={feature.title}>
              <CardHeader>
                <div className="flex items-center space-x-2">
                  <Icon className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Tips</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Connect multiple sites to manage them all from one dashboard</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Review AI insights regularly to improve your content and SEO</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Use the Content section to create and schedule posts</span>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <span>Check Reports for detailed analytics and performance metrics</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button onClick={onComplete} size="lg">
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
}
