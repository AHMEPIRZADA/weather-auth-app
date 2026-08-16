import React, { useState, useEffect } from 'react';
import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import Auth from './components/Auth';
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import LocationBtn from './components/LocationBtn';
import axios from 'axios';
import { AnimatePresence, motion } from 'framer-motion';
import Swal from 'sweetalert2';
import styles from './App.module.css';

const API_KEY = '8d86be893d2f42a188d131751260905';
const BASE_URL = 'https://api.weatherapi.com/v1';

const App = () => {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  // Weather States
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [unit, setUnit] = useState('C');
  const [bgClass, setBgClass] = useState('default');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const fetchWeather = async (city) => {
    setLoading(true);
    try {
      const res = await axios.get(`${BASE_URL}/current.json`, {
        params: { key: API_KEY, q: city, aqi: 'yes' }
      });
      const data = res.data;
      const weatherData = {
        name: data.location.name,
        country: data.location.country,
        local_time: data.location.localtime,
        temp: data.current.temp_c,
        feels_like: data.current.feelslike_c,
        humidity: data.current.humidity,
        wind_speed: data.current.wind_kph,
        uv: data.current.uv,
        aqi: data.current.air_quality?.['us-epa-index'] || 'N/A',
        condition: data.current.condition.text,
        icon: data.current.condition.icon,
        isDay: data.current.is_day === 1,
      };
      setWeather(weatherData);
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'City not found',
        text: 'Please try again with a valid city name.',
        background: '#1e293b',
        color: '#f1f5f9',
        confirmButtonColor: '#60a5fa',
      });
    } finally {
      setLoading(false);
    }
  };

  const fetchByLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      setLoading(true);
      try {
        const res = await axios.get(`${BASE_URL}/current.json`, {
          params: { key: API_KEY, q: `${latitude},${longitude}`, aqi: 'yes' }
        });
        const data = res.data;
        setWeather({
          name: data.location.name,
          country: data.location.country,
          local_time: data.location.localtime,
          temp: data.current.temp_c,
          feels_like: data.current.feelslike_c,
          humidity: data.current.humidity,
          wind_speed: data.current.wind_kph,
          uv: data.current.uv,
          aqi: data.current.air_quality?.['us-epa-index'] || 'N/A',
          condition: data.current.condition.text,
          icon: data.current.condition.icon,
          isDay: data.current.is_day === 1,
        });
      } catch (err) {
        Swal.fire('Error', 'Could not fetch location weather', 'error');
      } finally {
        setLoading(false);
      }
    });
  };

  useEffect(() => {
    if (user) {
      fetchWeather('Islamabad');
    }
  }, [user]);

  if (authLoading) return null;

  // Show Auth screen if user is not logged in
  if (!user) {
    return <Auth />;
  }

  return (
    <div className={`${styles.app} ${styles[bgClass]}`}>
      <div className={styles.container}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <p style={{ color: '#fff' }}>Welcome, <strong>{user.email || user.displayName}</strong></p>
          <button 
            onClick={() => signOut(auth)} 
            style={{ padding: '6px 16px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '20px', cursor: 'pointer' }}
          >
            Logout
          </button>
        </div>

        <div className={styles.topBar}>
          <SearchBar onSearch={fetchWeather} loading={loading} />
          <LocationBtn onLocation={fetchByLocation} loading={loading} />
        </div>

        <AnimatePresence mode="wait">
          {loading ? (
            <div className={styles.loaderWrapper}><div className={styles.spinner}></div></div>
          ) : (
            weather && <WeatherCard weather={weather} unit={unit} setUnit={setUnit} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default App;