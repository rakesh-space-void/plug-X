import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useAppContext } from '../../context/AppContext';
import { Charger, VehicleType } from '../../types';
import { MapPin, Navigation, Star, Battery, Filter, Zap, Activity } from 'lucide-react';
import ImageGallery from '../../components/ImageGallery';

// Fix Leaflet default icon issues in React
import 'leaflet/dist/leaflet.css';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerIconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIconRetina,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper component to change map view
const ChangeView = ({ center }: { center: [number, number] }) => {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 9);
  }, [center, map]);
  return null;
};

const MapSection = () => {
  const { user, chargers, reportCharger } = useAppContext() as any;
  const navigate = useNavigate();
  
  const [filterType, setFilterType] = useState<VehicleType | 'All'>('All');
  const [maxPrice, setMaxPrice] = useState<number>(300);
  const [selectedCharger, setSelectedCharger] = useState<Charger | null>(null);
  
  // Punjab Center for Leaflet [lat, lng]
  const punjabCenter: [number, number] = [31.1471, 75.3412];

  const filteredChargers = chargers.filter((c: Charger) => 
    c.status === 'Available' &&
    c.pricePerHour <= maxPrice &&
    (filterType === 'All' || c.vehicleTypes.includes(filterType as VehicleType))
  );

  return (
    <div className="db-section animate-fade-in" style={{ height: 'calc(100vh - 180px)', minHeight: '600px', display: 'flex', flexDirection: 'column' }}>
      <h2 className="db-section-title" style={{ marginBottom: '1rem' }}>Interactive Map</h2>
      <div style={{ display: 'flex', gap: '1.5rem', flex: 1, height: '100%' }}>
        
        {/* Sidebar Filters & List */}
        <div style={{ width: '380px', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
          
          <div className="glass-card" style={{ padding: '1.25rem' }}>
            <h2 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem', fontSize: '1.25rem' }}>
              <Filter size={20} /> Find Chargers
            </h2>
            
            <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1rem' }}>
              <select 
                className="input" 
                value={filterType} 
                onChange={(e: any) => setFilterType(e.target.value as VehicleType | 'All')}
                style={{ flex: 1 }}
              >
                <option value="All">All Vehicles</option>
                <option value="Car">Cars</option>
                <option value="Scooter">Scooters</option>
                <option value="Bike">Bikes</option>
              </select>
              
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--surface)', padding: '0 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Max:</span>
                <input 
                  type="range" 
                  min="50" max="500" step="10" 
                  value={maxPrice} 
                  onChange={(e: any) => setMaxPrice(Number(e.target.value))} 
                  style={{ width: '100%', cursor: 'pointer' }}
                />
              </div>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', margin: 0 }}>Showing chargers under ₹{maxPrice}/hr</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {filteredChargers.map((charger: Charger) => (
              <div 
                key={charger.id} 
                className="glass-card"
                onClick={() => setSelectedCharger(charger)}
                style={{ 
                  cursor: 'pointer', 
                  border: selectedCharger?.id === charger.id ? '1px solid var(--primary)' : '1px solid transparent',
                  padding: '1rem'
                }}
              >
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <ImageGallery 
                    images={charger.images || []} 
                    mainImage={charger.image} 
                    name={charger.name} 
                    style={{ width: '80px', height: '80px' }} 
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ margin: 0, fontSize: '1rem' }}>{charger.name}</h4>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', color: 'var(--warning)', fontSize: '0.875rem' }}>
                          <Star size={14} fill="var(--warning)" /> {charger.rating}
                        </div>
                      </div>
                    </div>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', margin: '0.25rem 0' }}>
                      <MapPin size={12} /> {charger.location}
                    </p>
                    {charger.description && (
                      <p style={{ 
                        fontSize: '0.75rem', 
                        color: 'rgba(255,255,255,0.6)', 
                        margin: '0.5rem 0',
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        lineHeight: '1.4'
                      }}>
                        {charger.description}
                      </p>
                    )}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                      <div style={{ fontWeight: 'bold', color: 'var(--primary)' }}>₹{charger.pricePerHour}/hr</div>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button 
                          onClick={(e: any) => { 
                            e.stopPropagation(); 
                            if (window.confirm("Report this charger for incorrect details or fake images?")) {
                              reportCharger(charger.id);
                            }
                          }}
                          className="btn"
                          style={{ padding: '0.4rem', color: 'var(--text-muted)', border: '1px solid rgba(255,255,255,0.1)' }}
                          title="Report Fraud"
                        >
                          <Activity size={14} />
                        </button>
                        <button 
                          onClick={(e: any) => { 
                            e.stopPropagation(); 
                            if (!user?.isVerified) {
                              navigate('/verification');
                            } else {
                              navigate(`/book/${charger.id}`);
                            }
                          }} 
                          className="btn btn-primary" 
                          style={{ padding: '0.4rem 0.8rem', fontSize: '0.75rem' }}
                        >
                          {user?.isVerified ? 'Book Now' : 'Verify to Book'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaflet Map */}
        <div style={{ flex: 1, position: 'relative', minHeight: '500px', display: 'flex' }}>
          <MapContainer center={punjabCenter} zoom={9} zoomControl={false} style={{ height: '100%', width: '100%', flex: 1, borderRadius: 'var(--radius-lg)' }}>
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            
            {/* Update center when a charger is selected */}
            {selectedCharger && <ChangeView center={[selectedCharger.lat, selectedCharger.lng]} />}

            {filteredChargers.map((charger: Charger) => (
              <Marker 
                key={charger.id} 
                position={[charger.lat, charger.lng]}
                eventHandlers={{
                  click: () => setSelectedCharger(charger)
                }}
              >
                <Popup>
                  <div style={{ minWidth: '150px' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>{charger.name}</h4>
                    <p style={{ margin: '0 0 0.5rem 0', fontSize: '0.8rem' }}>₹{charger.pricePerHour}/hr</p>
                    {charger.description && (
                      <p style={{ 
                        margin: '0 0 1rem 0', 
                        fontSize: '0.75rem', 
                        color: 'var(--text-muted)',
                        fontStyle: 'italic',
                        lineHeight: '1.4',
                        borderLeft: '2px solid var(--primary)',
                        paddingLeft: '0.5rem'
                      }}>
                        {charger.description}
                      </p>
                    )}
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      <button 
                        onClick={() => navigate(`/book/${charger.id}`)}
                        className="btn btn-primary" 
                        style={{ width: '100%', padding: '0.4rem', fontSize: '0.75rem' }}
                      >
                        Book
                      </button>
                      <a 
                        href={`https://www.google.com/maps/dir/?api=1&destination=${charger.lat},${charger.lng}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="btn btn-outline"
                        style={{ padding: '0.4rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                      >
                        <Navigation size={14} />
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>

          {/* Floating Map Controls */}
          <div style={{ position: 'absolute', top: '1rem', right: '1rem', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <div className="glass" style={{ padding: '0.5rem', borderRadius: 'var(--radius-md)', pointerEvents: 'none' }}>
              <span className="text-gradient" style={{ fontWeight: 'bold' }}>Live Map</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default MapSection;
