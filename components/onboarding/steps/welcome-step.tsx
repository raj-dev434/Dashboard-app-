'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Globe, Zap, Shield } from 'lucide-react';

interface WelcomeStepProps {
  onNext: () => void;
}

export function WelcomeStep({ onNext }: WelcomeStepProps) {
  return (
    <div className="space-y-6">
      <div className="text-center space-y-2">
        <h2 className="text-2xl font-bold">Welcome to WestWP!</h2>
        <p className="text-muted-foreground">
          Your AI-powered WordPress management platform. Let's get you started.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">AI-Powered Insights</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Get intelligent recommendations for content, SEO, and site optimization powered by AI.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Globe className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Multi-Site Management</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Manage multiple WordPress sites from one dashboard. Connect and monitor all your sites easily.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Zap className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Automated Actions</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Automate content creation, publishing, and optimization tasks to save time and effort.
            </CardDescription>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Shield className="h-5 w-5 text-primary" />
              <CardTitle className="text-lg">Secure & Reliable</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Enterprise-grade security with encrypted connections and secure API integrations.
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      <div className="flex justify-end">
        <Button onClick={onNext} size="lg">
          Get Started
        </Button>
      </div>
    </div>
  );
}
