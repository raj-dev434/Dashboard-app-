'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Globe,
  FileText,
  Lightbulb,
  Settings,
  BarChart3,
} from 'lucide-react';

interface NavItem {
  titleKey: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const navItems: NavItem[] = [
  {
    titleKey: 'navigation.dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    titleKey: 'navigation.sites',
    href: '/dashboard/sites',
    icon: Globe,
  },
  {
    titleKey: 'navigation.content',
    href: '/dashboard/content',
    icon: FileText,
  },
  {
    titleKey: 'navigation.insights',
    href: '/dashboard/insights',
    icon: Lightbulb,
  },
  {
    titleKey: 'navigation.reports',
    href: '/dashboard/reports',
    icon: BarChart3,
  },
  {
    titleKey: 'navigation.settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
];

export function Sidebar() {
  const t = useTranslations();
  const pathname = usePathname();

  return (
    <div className="flex h-full w-64 flex-col border-r bg-background">
      <div className="flex h-16 items-center border-b px-6">
        <Link href="/dashboard" className="flex items-center space-x-2">
          <span className="text-xl font-bold">WestWP</span>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname?.includes(item.href) || pathname?.startsWith(`${item.href}/`);
          
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center space-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{t(item.titleKey)}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
