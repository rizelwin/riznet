'use client';

import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Activity, UserPlus, ShoppingCart, CreditCard, AlertCircle } from 'lucide-react';

interface Activity {
  id: string;
  action: string;
  user_name?: string;
  created_at: string;
  type: 'user' | 'order' | 'payment' | 'alert';
}

interface ActivityFeedProps {
  activities?: Activity[];
}

export function ActivityFeed({ activities = [] }: ActivityFeedProps) {
  const getIcon = (type: string) => {
    switch (type) {
      case 'user': return UserPlus;
      case 'order': return ShoppingCart;
      case 'payment': return CreditCard;
      case 'alert': return AlertCircle;
      default: return Activity;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'user': return 'from-blue-500 to-cyan-500';
      case 'order': return 'from-indigo-500 to-purple-500';
      case 'payment': return 'from-emerald-500 to-teal-500';
      case 'alert': return 'from-red-500 to-orange-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getActionLabel = (action: string, userName?: string) => {
    if (userName) {
      return `${userName}: ${action}`;
    }
    return action;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <Activity className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No recent activity</p>
          </div>
        ) : (
          <div className="space-y-3">
            {activities.slice(0, 8).map((activity, i) => {
              const Icon = getIcon(activity.type);
              const color = getColor(activity.type);
              return (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="h-4 w-4 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {getActionLabel(activity.action, activity.user_name)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(activity.created_at).toLocaleString('id-ID', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );
}