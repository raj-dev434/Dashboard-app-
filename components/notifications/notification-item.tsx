'use client';

import { useTranslations } from 'next-intl';
import type { Notification } from '@/lib/api/types';
import { Button } from '@/components/ui/button';
import { Check, X, Info, CheckCircle2, AlertTriangle, AlertCircle } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import Link from 'next/link';
import { cn } from '@/lib/utils';

interface NotificationItemProps {
  notification: Notification;
  onMarkRead: () => void;
  onDelete: () => void;
}

const typeIcons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: AlertCircle,
  system: Info,
};

const typeColors = {
  info: 'text-blue-500',
  success: 'text-green-500',
  warning: 'text-yellow-500',
  error: 'text-red-500',
  system: 'text-gray-500',
};

export function NotificationItem({ notification, onMarkRead, onDelete }: NotificationItemProps) {
  const t = useTranslations('notifications');
  const Icon = typeIcons[notification.type] || Info;
  const iconColor = typeColors[notification.type] || 'text-gray-500';

  const content = (
    <div className={cn(
      "flex items-start gap-3 p-3 hover:bg-accent transition-colors",
      !notification.read && "bg-accent/50"
    )}>
      <div className={cn("flex-shrink-0 mt-0.5", iconColor)}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <p className={cn("text-sm font-medium", !notification.read && "font-semibold")}>
              {notification.title}
            </p>
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {notification.message}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {formatDistanceToNow(new Date(notification.created_at), { addSuffix: true })}
            </p>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            {!notification.read && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onMarkRead();
                }}
                title={t('markAsRead')}
              >
                <Check className="h-3 w-3" />
              </Button>
            )}
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onDelete();
              }}
              title={t('delete')}
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
        {notification.action_url && notification.action_label && (
          <div className="mt-2">
            <Button variant="outline" size="sm" asChild>
              <Link href={notification.action_url}>
                {notification.action_label}
              </Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );

  if (notification.action_url && !notification.action_label) {
    return (
      <Link href={notification.action_url} className="block">
        {content}
      </Link>
    );
  }

  return content;
}
