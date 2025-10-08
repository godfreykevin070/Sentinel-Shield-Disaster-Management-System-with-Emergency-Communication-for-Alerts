import React, { useState } from 'react';
import { RiskMetricsComponent } from "./RiskMetrics";
import { MapView } from "./MapView";
import { DisasterCard } from './DisasterCard';
import { AlertPanel } from './AlertPanel';
import { useDisasterData } from '../hooks/DisasterData';
import { Shield, Search, Filter, RefreshCw } from 'lucide-react';
import type { DisasterType, RiskLevel } from '../types/disaster';

import axios from "axios";
const API_URL = "http://localhost:8080/api/DisasterAlerts";
const SMS_API_URL = "http://127.0.0.1:5000/send-sms";

export const Dashboard: React.FC = () => {
  const { events, metrics, isLoading } = useDisasterData();
  const [selectedFilter, setSelectedFilter] = useState<DisasterType | 'all'>('all');
  const [selectedRiskLevel, setSelectedRiskLevel] = useState<RiskLevel | 'all'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSendAlert = async (id: string) => {
    try {
      const { data: alert } = await axios.get(`${API_URL}/${id}`);

      const updatedAlert = { ...alert, alertSent: "false" }; // assuming "true" means sent

      const { data } = await axios.put(`${API_URL}/${id}`, updatedAlert);
      console.log("✅ Alert updated successfully:", data);

      const smsResponse = await axios.post(SMS_API_URL, {
        to: "+918825534694",       // recipient phone number
        message: `Alert: ${alert.title || "Emergency Alert"}`
      });

      console.log("✅ SMS sent successfully:", smsResponse.data);
      window.alert("Alert sent and SMS delivered successfully!");
    } catch (error) {
      console.error("❌ Failed to send alert or SMS", error);
      window.alert("Failed to send alert or SMS");
    }
  };

  const filteredEvents = events.filter(event => {
    const matchesType = selectedFilter === 'all' || event.eventType === selectedFilter;
    const matchesRisk = selectedRiskLevel === 'all' || event.riskLevel["alertLevel"] === selectedRiskLevel;
    const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.country.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesRisk && matchesSearch;
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="flex items-center space-x-3 text-white">
          <RefreshCw className="w-6 h-6 animate-spin" />
          <span>Loading disaster data...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-6 py-4 mb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Shield className="w-8 h-8 text-red-400" />
            <div>
              <h1 className="text-2xl font-bold">Sentinel Shield - Disaster Early Warning System</h1>
              <p className="text-sm text-gray-400">Real-time monitoring & alert management</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-gray-300">Live Data</span>
            </div>
            <div className="text-sm text-gray-400">
              {new Date().toLocaleString()}
            </div>
          </div>
        </div>
      </header>

      {/* Metrics */}
      <div className="relative py-4 px-8">
        <RiskMetricsComponent metrics={metrics} />
      </div>

      {/* Map */}
      <div className="relative py-4 px-8">
        <MapView events={events} />
      </div>

      {/* Events */}
      <div className="relative py-4 px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Events List */}
          <div className="lg:col-span-2 space-y-6">
            {/* Filters */}
            <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center space-x-2 flex-1">
                  <Search className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="flex-1 bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Filter className="w-4 h-4 text-gray-400" />
                  <select
                    value={selectedFilter}
                    onChange={(e) => setSelectedFilter(e.target.value as DisasterType | 'all')}
                    className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="all">All Types</option>
                    <option value="FL">Flood</option>
                    <option value="WF">Wildfire</option>
                    <option value="EQ">Earthquake</option>
                    <option value="TC">Cyclone</option>
                    <option value="DR">Drought</option>
                  </select>
                  <select
                    value={selectedRiskLevel}
                    onChange={(e) => setSelectedRiskLevel(e.target.value as RiskLevel | 'all')}
                    className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="all">All Risk Levels</option>
                    <option value="Green">Low</option>
                    <option value="Yellow">Moderate</option>
                    <option value="Orange">High</option>
                    <option value="Red">Critical</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Events Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredEvents.map((event) => (
                <DisasterCard
                  key={event.id}
                  event={event}
                  onAlertSend={handleSendAlert}
                />
              ))}
            </div>
            {filteredEvents.length === 0 && (
              <div className="text-center py-12 text-gray-400">
                <Shield className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No events match your current filters.</p>
              </div>
            )}
          </div>

          {/* Alert Panel */}
          <div className="lg:col-span-1">
            <AlertPanel alertsSentToday={metrics.alertsSentToday} />
          </div>

        </div>
      </div>
    </div>
  );
}
