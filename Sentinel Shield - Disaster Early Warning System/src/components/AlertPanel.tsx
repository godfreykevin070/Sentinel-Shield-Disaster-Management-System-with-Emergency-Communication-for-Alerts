import React, { useState } from 'react';
import { Bell, Phone, Mail, Users, Settings, Check, X } from 'lucide-react';
import type { EmergencyContact } from '../types/disaster';

interface AlertPanelProps {
  alertsSentToday: number;
}

export const AlertPanel: React.FC<AlertPanelProps> = ({ alertsSentToday }) => {
  const [contacts] = useState<EmergencyContact[]>([
    {
      id: '1',
      name: 'Emergency Command Center',
      role: 'Primary Response',
      phone: '+91-1234567890',
      email: 'command@emergency.gov.in',
      isActive: true,
    },
    {
      id: '2',
      name: 'District Collector Office',
      role: 'Administrative',
      phone: '+91-9876543210',
      email: 'collector@district.gov.in',
      isActive: true,
    },
    {
      id: '3',
      name: 'Fire Department',
      role: 'Fire Response',
      phone: '+91-9876543211',
      email: 'fire@emergency.gov.in',
      isActive: true,
    },
    {
      id: '4',
      name: 'Medical Emergency',
      role: 'Health Response',
      phone: '+91-9876543212',
      email: 'medical@emergency.gov.in',
      isActive: false,
    },
  ]);

  const [alertHistory] = useState([
    { time: '14:30', event: 'Flood Alert - Mumbai', status: 'sent', recipients: 4 },
    { time: '13:15', event: 'Fire Warning - Delhi', status: 'sent', recipients: 3 },
    { time: '12:45', event: 'Earthquake - Uttarakhand', status: 'failed', recipients: 0 },
    { time: '11:20', event: 'Cyclone Watch - Chennai', status: 'sent', recipients: 4 },
  ]);

  return (
    <div className="space-y-6">
      {/* Alert Statistics */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white flex items-center">
            <Bell className="w-5 h-5 mr-2 text-blue-400" />
            Alert Management
          </h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{alertsSentToday}</div>
            <div className="text-sm text-gray-400">Sent Today</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">4</div>
            <div className="text-sm text-gray-400">Active Contacts</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-400">98%</div>
            <div className="text-sm text-gray-400">Success Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-400">2.3s</div>
            <div className="text-sm text-gray-400">Avg Send Time</div>
          </div>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white flex items-center">
            <Users className="w-4 h-4 mr-2 text-green-400" />
            Emergency Contacts
          </h3>
          <button className="text-blue-400 hover:text-blue-300 text-sm flex items-center">
            <Settings className="w-4 h-4 mr-1" />
            Manage
          </button>
        </div>
        
        <div className="space-y-3">
          {contacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <div className={`w-3 h-3 rounded-full ${contact.isActive ? 'bg-green-400' : 'bg-gray-500'}`}></div>
                <div>
                  <div className="font-medium text-white text-sm">{contact.name}</div>
                  <div className="text-xs text-gray-400">{contact.role}</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 text-xs text-gray-400">
                <Phone className="w-3 h-3" />
                <Mail className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Alert History */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 p-4">
        <h3 className="font-semibold text-white mb-4">Recent Alert History</h3>
        
        <div className="space-y-3">
          {alertHistory.map((alert, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-3 bg-gray-700 rounded-lg"
            >
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  {alert.status === 'sent' ? (
                    <Check className="w-4 h-4 text-green-400" />
                  ) : (
                    <X className="w-4 h-4 text-red-400" />
                  )}
                </div>
                <div>
                  <div className="font-medium text-white text-sm">{alert.event}</div>
                  <div className="text-xs text-gray-400">{alert.time} - {alert.recipients} recipients</div>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                alert.status === 'sent' 
                  ? 'bg-green-900 text-green-400 border border-green-700' 
                  : 'bg-red-900 text-red-400 border border-red-700'
              }`}>
                {alert.status.toUpperCase()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};