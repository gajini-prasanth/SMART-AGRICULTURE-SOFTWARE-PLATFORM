import React, { useState, useEffect } from 'react';
import { CloudSun, Droplets, Wind, Sun, CloudRain, AlertTriangle, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { advisoryService } from '../services/api';

export default function WeatherAdvisory() {
  const [location, setLocation] = useState('Anand');
  const [state, setState] = useState('Gujarat');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const [customCity, setCustomCity] = useState('');
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  useEffect(() => {
    fetchWeather();
  }, [location, state]);

  const fetchWeather = async (loc = location, st = state) => {
    setLoading(true);
    try {
      const res = await advisoryService.getWeather(loc, st);
      setData(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }

    setGeoLoading(true);
    setGeoError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          // Reverse geocode via BigDataCloud or OpenStreetMap Nominatim
          const res = await fetch(
            `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
          );
          if (res.ok) {
            const geoData = await res.json();
            const detectedCity = geoData.city || geoData.locality || geoData.principalSubdivision || 'My Location';
            const detectedState = geoData.principalSubdivision || geoData.countryName || 'Local Region';
            
            setLocation(detectedCity);
            setState(detectedState);
            fetchWeather(detectedCity, detectedState);
          } else {
            // Fallback coordinates display
            const locName = `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;
            setLocation(locName);
            setState('GPS Coordinates');
            fetchWeather(locName, 'GPS');
          }
        } catch (e) {
          console.warn('Reverse geocoding error:', e);
          const locName = `${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;
          setLocation(locName);
          setState('GPS Coordinates');
          fetchWeather(locName, 'GPS');
        } finally {
          setGeoLoading(false);
        }
      },
      (error) => {
        setGeoLoading(false);
        if (error.code === error.PERMISSION_DENIED) {
          setGeoError('Location permission was denied. Please allow location in your browser address bar.');
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          setGeoError('Location information is unavailable.');
        } else {
          setGeoError('Could not retrieve your location within the timeout.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  const handleCustomCitySubmit = (e) => {
    e.preventDefault();
    if (customCity.trim()) {
      const cleanCity = customCity.trim();
      setLocation(cleanCity);
      setState('India');
      fetchWeather(cleanCity, 'India');
      setCustomCity('');
    }
  };

  return (
    <div className="animate-fade">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: 800, color: '#0f172a' }}>
            Agricultural Meteorological Advisory
          </h1>
          <p style={{ fontSize: '13.5px', color: '#64748b' }}>
            Hyper-localized precipitation, humidity index, and tailored irrigation guidelines
          </p>
        </div>

        {/* Location selector and Live Location detection */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={handleUseCurrentLocation}
            disabled={geoLoading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              padding: '8px 14px',
              borderRadius: '10px',
              border: '1px solid #16a34a',
              background: '#f0fdf4',
              color: '#15803d',
              fontSize: '13px',
              fontWeight: 700,
              cursor: geoLoading ? 'not-allowed' : 'pointer',
              transition: 'all 0.2s ease',
              boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
            }}
            title="Detect and use current device GPS location"
          >
            <MapPin size={16} />
            {geoLoading ? 'Detecting Location...' : 'Use My Current Location'}
          </button>

          <select
            value={['Anand', 'Rajkot', 'Thanjavur', 'Karnal'].includes(location) ? location : ''}
            onChange={(e) => {
              if (!e.target.value) return;
              setLocation(e.target.value);
              if (e.target.value === 'Thanjavur') setState('Tamil Nadu');
              else if (e.target.value === 'Karnal') setState('Haryana');
              else setState('Gujarat');
            }}
            style={{ padding: '8px 14px', borderRadius: '10px', border: '1px solid #cbd5e1', fontSize: '13px', fontWeight: 600, background: '#fff' }}
          >
            {!['Anand', 'Rajkot', 'Thanjavur', 'Karnal'].includes(location) && (
              <option value="">{location} ({state})</option>
            )}
            <option value="Anand">Anand, Gujarat</option>
            <option value="Rajkot">Rajkot, Gujarat</option>
            <option value="Thanjavur">Thanjavur, Tamil Nadu</option>
            <option value="Karnal">Karnal, Haryana</option>
          </select>

          {/* Search any city */}
          <form onSubmit={handleCustomCitySubmit} style={{ display: 'flex', gap: '6px' }}>
            <input
              type="text"
              placeholder="Or enter city/district..."
              value={customCity}
              onChange={(e) => setCustomCity(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: '10px',
                border: '1px solid #cbd5e1',
                fontSize: '13px',
                width: '170px'
              }}
            />
            <button
              type="submit"
              style={{
                padding: '8px 12px',
                borderRadius: '10px',
                border: 'none',
                background: '#0284c7',
                color: '#fff',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Set
            </button>
          </form>
        </div>
      </div>

      {geoError && (
        <div style={{
          marginBottom: '18px',
          padding: '10px 14px',
          background: '#fef2f2',
          border: '1px solid #fecaca',
          borderRadius: '10px',
          color: '#b91c1c',
          fontSize: '13px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          <AlertTriangle size={16} />
          {geoError}
        </div>
      )}

      {/* Main Weather Metric Showcase */}
      <div style={{
        background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 50%, #075985 100%)',
        borderRadius: '20px',
        padding: '32px',
        color: 'white',
        marginBottom: '28px',
        boxShadow: '0 10px 25px -5px rgba(2, 132, 199, 0.3)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: '#bae6fd' }}>
              <MapPin size={16} /> {location}, {state} (IMD Agro-Station)
            </div>
            <div style={{ fontSize: '48px', fontWeight: 800, marginTop: '8px', lineHeight: 1 }}>
              {data?.temperature || 28.5}°C
            </div>
            <div style={{ fontSize: '16px', color: '#e0f2fe', marginTop: '6px' }}>
              {data?.condition || 'Partly Cloudy'} • Feels like {data?.feelsLike || 30.2}°C
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px', background: 'rgba(255, 255, 255, 0.1)', padding: '16px 24px', borderRadius: '16px', backdropFilter: 'blur(8px)' }}>
            <div>
              <div style={{ fontSize: '11px', color: '#bae6fd' }}>HUMIDITY</div>
              <div style={{ fontSize: '18px', fontWeight: 800 }}>{data?.humidity || 68}%</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#bae6fd' }}>PRECIPITATION</div>
              <div style={{ fontSize: '18px', fontWeight: 800 }}>{data?.rainfall || 2.4} mm</div>
            </div>
            <div>
              <div style={{ fontSize: '11px', color: '#bae6fd' }}>WIND SPEED</div>
              <div style={{ fontSize: '18px', fontWeight: 800 }}>{data?.windSpeedKmh || 12.5} km/h</div>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Agricultural Forecast */}
      <div style={{ background: '#ffffff', padding: '24px', borderRadius: '18px', border: '1px solid #e2e8f0', marginBottom: '28px' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: '#0f172a' }}>
          7-Day Farming Weather Forecast
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '12px' }}>
          {data?.forecast?.map((day, idx) => (
            <div
              key={idx}
              style={{
                background: idx === 0 ? '#f0fdf4' : '#f8fafc',
                border: '1px solid',
                borderColor: idx === 0 ? '#86efac' : '#e2e8f0',
                borderRadius: '12px',
                padding: '14px',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: '12px', fontWeight: 700, color: idx === 0 ? '#16a34a' : '#64748b' }}>
                {day.day}
              </div>
              <div style={{ margin: '8px 0' }}>
                <CloudSun size={24} color={idx === 0 ? '#16a34a' : '#0284c7'} style={{ margin: '0 auto' }} />
              </div>
              <div style={{ fontSize: '14px', fontWeight: 800, color: '#0f172a' }}>
                {day.tempMax}° / <span style={{ color: '#64748b' }}>{day.tempMin}°</span>
              </div>
              <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
                {day.condition}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Agronomic Decision Guidelines */}
      <div style={{ background: '#ffffff', padding: '24px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
        <h3 style={{ fontSize: '16px', fontWeight: 700, marginBottom: '16px', color: '#166534', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <CheckCircle size={20} /> Current Farming Activity Advisories
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {data?.advisories?.map((adv, idx) => (
            <div
              key={idx}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                background: '#f0fdf4',
                border: '1px solid #bbf7d0',
                borderRadius: '10px',
                fontSize: '13.5px',
                color: '#14532d',
                fontWeight: 500
              }}
            >
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#22c55e', flexShrink: 0 }}></span>
              {adv}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
