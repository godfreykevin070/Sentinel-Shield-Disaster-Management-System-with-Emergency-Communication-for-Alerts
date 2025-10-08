import React from 'react';
import { Droplets, Flame, Zap, Wind, Sun, MapPin, Users, Clock, AlertTriangle } from 'lucide-react';
import type { DisasterEvent, DisasterType, RiskLevel } from '../types/disaster';

interface DisasterCardProps {
  event: DisasterEvent;
  onAlertSend: (eventId: string) => void;
}

const riskMap: Record<RiskLevel, string> = {
  Green: "Low",
  Yellow: "Moderate",
  Orange: "High",
  Red: "Critical",
};

const getDisasterIcon = (type: DisasterType) => {
  const icons = {
    FL: Droplets,
    WF: Flame,
    EQ: Zap,
    TC: Wind,
    DR: Sun,
  };
  return icons[type] || AlertTriangle;
};

const getRiskColor = (riskLevel: RiskLevel) => {
  const colors = {
    Green: 'text-green-400 bg-green-900 border-green-700',
    Yellow: 'text-yellow-400 bg-yellow-900 border-yellow-700',
    Orange: 'text-orange-400 bg-orange-900 border-orange-700',
    Red: 'text-red-400 bg-red-900 border-red-700',
  };
  return colors[riskLevel];
};

const getIconColor = (type: DisasterType) => {
  const colors = {
    FL: 'text-blue-400',
    WF: 'text-red-400',
    EQ: 'text-yellow-400',
    TC: 'text-gray-400',
    DR: 'text-orange-400',
  };
  return colors[type];
};

export const DisasterCard: React.FC<DisasterCardProps> = ({ event, onAlertSend }) => {
  const Icon = getDisasterIcon(event.eventType);
  const iconColorClass = getIconColor(event.eventType);
  const riskColorClass = getRiskColor(event.riskLevel["alertLevel"]);

  const formatTimeAgo = (timestamp: string | Date) => {
    const dateObj = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    const now = Date.now();
    const diff = now - dateObj.getTime();

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    // const remainingHours = hours % 24;
    // const remainingMinutes = minutes % 60;

    if (days > 0) {
      return `${days} days ago`;
    } else if (hours > 0) {
      return `${hours} hours ago`;
    } else {
      return `${minutes} min ago`;
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg border border-gray-700 hover:border-gray-600 transition-all duration-200 hover:shadow-lg overflow-hidden">
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-700 rounded-lg">
              <Icon className={`w-5 h-5 ${iconColorClass}`} />
            </div>
            <div>
              <h3 className="font-semibold text-white text-sm">{event.title}</h3>
              <div className="flex items-center space-x-1 text-xs text-gray-400 mt-1">
                <MapPin className="w-3 h-3" />
                <span>{event.country}</span>
              </div>
            </div>
          </div>
          <div className={`px-2 py-1 rounded-full text-xs font-medium border ${riskColorClass}`}>
            {riskMap[event.riskLevel["alertLevel"]].toUpperCase()}
          </div>
        </div>

        <p className="text-sm text-gray-300 mb-4 line-clamp-2">{event.description}</p>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <Users className="w-3 h-3" />
            <span>{event.populationAtRisk["unit_value"]["value"].toLocaleString()} at risk</span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            <span>{formatTimeAgo(event.timeStamp)}</span>
          </div>
        </div>

        {event.severity["unit_value"]["value"] && (
          <div className="flex items-center space-x-2 text-xs text-gray-400 mb-3">
            <AlertTriangle className="w-3 h-3" />
            <span>{event.severity["value"]}</span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className={`w-2 h-2 rounded-full ${event.isCurrent ? 'bg-green-400' : 'bg-gray-500'}`}></div>
            <span className="text-xs text-gray-400">
              {event.isCurrent ? 'Active' : 'Inactive'}
            </span>
          </div>

          {event.alertSent === "false" ? (
            <button
              onClick={() => onAlertSend(event.id)}
              className="px-3 py-1 bg-gray-700 hover:bg-gray-900 text-white text-xs rounded-md transition-colors"
            >
              Send Alert
            </button>
          ) : (
            <span className="px-3 py-1 bg-gray-900 text-white text-xs rounded-md">
              Alert Sent
            </span>
          )}
        </div>
      </div>
    </div>
  );
};