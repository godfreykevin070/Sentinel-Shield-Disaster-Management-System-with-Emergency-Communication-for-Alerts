import React from 'react';
import { MapContainer, TileLayer, LayersControl, Marker, CircleMarker, Tooltip } from 'react-leaflet';
import L from "leaflet";
import 'leaflet/dist/leaflet.css';
import './MapStyle.css'
import type { DisasterEvent, RiskLevel } from '../types/disaster';

const { BaseLayer } = LayersControl;

interface MapViewProps {
  events: DisasterEvent[];
}

const getRiskColor = (riskLevel: RiskLevel) => {
  const icons = {
    Green: new L.Icon({
      iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [20, 33],
      iconAnchor: [10, 33],
      popupAnchor: [0, -28],
      shadowSize: [33, 33],
    }),
    Yellow: new L.Icon({
      iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-yellow.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [20, 33],
      iconAnchor: [10, 33],
      popupAnchor: [0, -28],
      shadowSize: [33, 33],
    }),
    Orange: new L.Icon({
      iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [20, 33],
      iconAnchor: [10, 33],
      popupAnchor: [0, -28],
      shadowSize: [33, 33],
    }),
    Red: new L.Icon({
      iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
      shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
      iconSize: [20, 33],
      iconAnchor: [10, 33],
      popupAnchor: [0, -28],
      shadowSize: [33, 33],
    }),
  };
  return icons[riskLevel];
};

export const MapView: React.FC<MapViewProps> = ({ events }) => {
  return (
    <>
      <div className="bg-gray-800 border border-gray-700 rounded-lg py-4 px-8 pb-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">Risk Zone Map</h2>
          <div className="flex items-center space-x-4 text-xs">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-300">Low</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-yellow-300"></div>
              <span className="text-gray-300">Moderate</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-orange-500"></div>
              <span className="text-gray-300">High</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="text-gray-300">Critical</span>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="relative">
          <div className="border border-gray-700 w-full h-80 md:h-100 lg:h-110 rounded-lg overflow-hidden">
            <MapContainer className="" center={[20, 10]} zoom={2} minZoom={2} style={{ height: "100%", width: "100%" }} >
              <LayersControl position="topright">
                <BaseLayer checked name="ESRI World Imagery">
                  <TileLayer
                    url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
                    attribution="Tiles © Esri — Source: Esri, Earthstar Geographics"
                  />
                </BaseLayer>
                <BaseLayer name="CartoDB Dark">
                  <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; CartoDB'
                  />
                </BaseLayer>
                <BaseLayer name="CartoDB">
                  <TileLayer
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    attribution='&copy; CartoDB'
                  />
                </BaseLayer>
                <BaseLayer name="OpenStreetMap">
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution="&copy; OpenStreetMap contributors"
                  />
                </BaseLayer>
                {events
                  .filter(event => event.isCurrent === "true")
                  .map(event => {
                    const lat = parseFloat(event.location["geo_lat"]);
                    const lng = parseFloat(event.location["geo_long"]);

                    // Add validation for coordinates
                    if (isNaN(lat) || isNaN(lng)) {
                      console.warn(`Invalid coordinates for event ${event.id}:`, event.location);
                      return null;
                    }

                    return (
                      <Marker
                        key={event.id}
                        position={[lat, lng]}
                        icon={getRiskColor(event.riskLevel.alertLevel)}
                      >
                        <CircleMarker
                          key={event.id}
                          center={[lat, lng]}
                          radius={5}
                          color={
                            event.riskLevel.alertLevel === "Red" ? "red" :
                              event.riskLevel.alertLevel === "Orange" ? "orange" :
                                event.riskLevel.alertLevel === "Yellow" ? "yellow" : "green"
                          }
                          fillOpacity={0.6}
                        />
                        <Tooltip direction="top" offset={[0, -28]} opacity={1}>
                          <div className="max-w-xs">
                            <strong className="text-sm">{event.title}</strong> <br />
                            Type: {event.eventType} <br />
                            Country: {event.country} <br />
                            Risk: {event.riskLevel?.alertLevel} ({event.riskLevel?.alertScore}) <br />
                            Population at risk: {event.populationAtRisk?.unit_value?.value || 'N/A'} {event.populationAtRisk?.unit_value?.unit || ''}
                          </div>
                        </Tooltip>
                      </Marker>
                    );
                  })}
              </LayersControl>
            </MapContainer>
          </div>
          <div className="border-2 border-red-500 absolute bottom-2 right-2 bg-gray-900 bg-opacity-80 px-2 py-1 rounded text-xs text-gray-300">
            Live Data - Last updated: {new Date().toLocaleTimeString()}
          </div>
        </div>
      </div>
    </>
  );
}