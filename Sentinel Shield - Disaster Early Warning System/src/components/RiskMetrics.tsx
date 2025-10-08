import React from 'react';
import { AlertTriangle, Users, Bell, Activity, Shield } from 'lucide-react';
import type { RiskMetrics } from '../types/disaster';

interface RiskMetricsProps {
  metrics: RiskMetrics;
}

export const RiskMetricsComponent: React.FC<RiskMetricsProps> = ({ metrics }) => {
  const metricCards = [
    {
      title: 'Active Events',
      value: metrics.totalActiveEvents,
      icon: Activity,
      color: 'bg-blue-500',
    },
    {
      title: 'Critical Alerts',
      value: metrics.criticalEvents,
      icon: AlertTriangle,
      color: 'bg-red-500',
    },
    {
      title: 'High Risk Events',
      value: metrics.highRiskEvents,
      icon: Shield,
      color: 'bg-orange-500',
    },
    {
      title: 'Population at Risk',
      value: metrics.affectedPopulation.toLocaleString(),
      icon: Users,
      color: 'bg-purple-500',
    },
    {
      title: 'Alerts Sent Today',
      value: metrics.alertsSentToday,
      icon: Bell,
      color: 'bg-indigo-500',
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
      {metricCards.map((metric, index) => {
        const Icon = metric.icon;
        return (
          <div
            key={index}
            className="bg-gray-800 rounded-lg p-4 border border-gray-700 hover:border-gray-600 transition-all duration-200 hover:shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <div className={`p-2 rounded-lg ${metric.color} bg-opacity-20`}>
                <Icon className="w-5 h-5" />
              </div>
            </div>
            <div className="space-y-1">
              <p className="text-2xl font-bold text-white">{metric.value}</p>
              <p className="text-sm text-gray-400">{metric.title}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};