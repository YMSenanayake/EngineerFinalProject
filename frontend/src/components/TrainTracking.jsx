import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Custom train icon
const trainIcon = L.divIcon({
  html: `<div style="font-size: 24px; text-shadow: 1px 1px 2px black;">🚂</div>`,
  className: "train-marker",
  iconSize: [30, 30],
  popupAnchor: [0, -15]
});

function MapController({ selectedTrain }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedTrain) return;

    const latlng = [selectedTrain.latitude, selectedTrain.longitude];

    // Smoothly fly to train location and open a popup
    try {
      map.flyTo(latlng, 13, { duration: 0.8 });

      const content = `
        <div style="font-family: Arial, system-ui, -apple-system, 'Segoe UI', Roboto; line-height:1.2">
          <strong>${selectedTrain.trainName}</strong><br/>
          <small>${selectedTrain.trainId}</small><br/>
          <div style="margin-top:6px; font-size:12px;">Status: ${selectedTrain.status}</div>
        </div>`;

      const popup = L.popup({ maxWidth: 300 }).setLatLng(latlng).setContent(content).openOn(map);

      return () => popup.remove();
    } catch (err) {
      console.error('MapController error:', err);
    }
  }, [selectedTrain, map]);

  return null;
}

export default function TrainTracking() {
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedTrain, setSelectedTrain] = useState(null);

  const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

  // Fetch trains from backend
  const fetchTrains = async () => {
    try {
      const response = await fetch(`${API}/api/trains`);
      if (!response.ok) throw new Error("Failed to fetch trains");
      const data = await response.json();
      setTrains(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching trains:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch trains on component mount and set interval
  useEffect(() => {
    fetchTrains();
    const interval = setInterval(fetchTrains, 5000); // Update every 5 seconds
    return () => clearInterval(interval);
  }, []);

  if (loading && trains.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">🚂</div>
          <p className="text-gray-600">Loading train locations...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex flex-col">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <h1 className="text-3xl font-bold">🚂 Train Tracking System</h1>
        <p className="text-sm mt-1">Real-time train locations and status</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 m-4 rounded">
          ⚠️ {error}
        </div>
      )}

      <div className="flex flex-1 overflow-hidden">
        {/* Map */}
        <div className="flex-1">
          <MapContainer
            center={[6.9271, 79.8612]} // Sri Lanka center
            zoom={8}
            style={{ height: "100%", width: "100%" }}
          >
            <MapController selectedTrain={selectedTrain} />
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            />
            
            {/* Render train markers */}
            {trains.map((train) => (
              <Marker
                key={train._id}
                position={[train.latitude, train.longitude]}
                icon={trainIcon}
                eventHandlers={{
                  click: () => setSelectedTrain(train)
                }}
              >
                <Popup>
                  <div className="p-2">
                    <h3 className="font-bold text-lg">{train.trainName}</h3>
                    <p className="text-sm"><strong>ID:</strong> {train.trainId}</p>
                    <p className="text-sm"><strong>Status:</strong> 
                      <span className={`ml-1 px-2 py-1 rounded text-white text-xs font-semibold ${
                        train.status === "On Time" ? "bg-green-500" :
                        train.status === "Delayed" ? "bg-orange-500" :
                        train.status === "Cancelled" ? "bg-red-500" :
                        "bg-blue-500"
                      }`}>
                        {train.status}
                      </span>
                    </p>
                    <p className="text-sm"><strong>Next Stop:</strong> {train.nextStop}</p>
                    {train.currentStop && <p className="text-sm"><strong>Current Stop:</strong> {train.currentStop}</p>}
                    {train.speed !== undefined && <p className="text-sm"><strong>Speed:</strong> {train.speed} km/h</p>}
                    {train.passengers !== undefined && <p className="text-sm"><strong>Passengers:</strong> {train.passengers}/{train.capacity}</p>}
                    <p className="text-xs text-gray-500 mt-2">Updated: {new Date(train.lastUpdated).toLocaleTimeString()}</p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Sidebar - Train List */}
        <div className="w-80 bg-white shadow-lg overflow-y-auto">
          <div className="p-4 bg-gray-50 border-b">
            <h2 className="text-xl font-bold">Active Trains ({trains.length})</h2>
            <button
              onClick={fetchTrains}
              className="mt-2 bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600 w-full"
            >
              🔄 Refresh
            </button>
          </div>

          {trains.length === 0 ? (
            <div className="p-4 text-center text-gray-500">
              No trains available
            </div>
          ) : (
            <div className="divide-y">
              {trains.map((train) => (
                <div
                  key={train._id}
                  className={`p-4 cursor-pointer hover:bg-blue-50 transition ${
                    selectedTrain?._id === train._id ? "bg-blue-100 border-l-4 border-blue-600" : ""
                  }`}
                  onClick={() => setSelectedTrain(train)}
                >
                  <h3 className="font-bold text-lg">{train.trainName}</h3>
                  <p className="text-xs text-gray-500">{train.trainId}</p>
                  
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded text-white text-xs font-semibold ${
                        train.status === "On Time" ? "bg-green-500" :
                        train.status === "Delayed" ? "bg-orange-500" :
                        train.status === "Cancelled" ? "bg-red-500" :
                        "bg-blue-500"
                      }`}>
                        {train.status}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600">
                      📍 <strong>{train.nextStop}</strong>
                    </p>
                    
                    {train.passengers !== undefined && (
                      <p className="text-sm text-gray-600">
                        👥 {train.passengers}/{train.capacity}
                      </p>
                    )}

                    {train.speed !== undefined && (
                      <p className="text-sm text-gray-600">
                        ⚡ {train.speed} km/h
                      </p>
                    )}

                    <p className="text-xs text-gray-400 mt-2">
                      {new Date(train.lastUpdated).toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
