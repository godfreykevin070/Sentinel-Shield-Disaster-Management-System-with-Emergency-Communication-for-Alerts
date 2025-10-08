import { useState, useEffect } from 'react';
import axios from "axios";
import type { DisasterEvent, RiskMetrics } from '../types/disaster';

const fetchData = async () => {
  const res = await axios.get("http://localhost:8080/api/DisasterAlerts");
  return res.data;
};

export const useDisasterData = () => {
  const [events, setEvents] = useState<DisasterEvent[]>([]);
  const [metrics, setMetrics] = useState<RiskMetrics>({
    totalActiveEvents: 0,
    criticalEvents: 0,
    highRiskEvents: 0,
    affectedPopulation: 0,
    alertsSentToday: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let intervalId: number;

    const loadData = async () => {
      try {
        const initialEvents = await fetchData();
        setEvents(initialEvents);
        setIsLoading(false);
      } catch (err) {
        console.error(err);
        setIsLoading(false);
      }
    };

    loadData();
    intervalId = setInterval(loadData, 5000);

    return () => clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const activeEvents = events.filter(e => e.isCurrent === "true");
    const criticalEvents = activeEvents.filter(e => e.riskLevel["alertLevel"] === 'Orange');
    const highRiskEvents = activeEvents.filter(e => e.riskLevel["alertLevel"] === 'Red');
    const affectedPopulation = activeEvents.reduce((sum, e) => {
      const val = Number(e.populationAtRisk?.["unit_value"]?.["value"]) || 0;
      return sum + val;
    }, 0);
    const alertsSentToday = events.filter(e =>
      e.alertSent &&
      new Date(e.timeStamp).toDateString() === new Date().toDateString()
    ).length;

    setMetrics({
      totalActiveEvents: activeEvents.length,
      criticalEvents: criticalEvents.length,
      highRiskEvents: highRiskEvents.length,
      affectedPopulation,
      alertsSentToday,
    });
  }, [events]);

  return {
    events,
    metrics,
    isLoading,
  };
};
