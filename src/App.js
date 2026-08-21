import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';
import Auth from './components/Auth';
import WeatherCard from './components/WeatherCard';
import SearchBar from './components/SearchBar';
import LocationBtn from './components/LocationBtn';
import styles from './App.module.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('');

  // Track Firebase Auth state change
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout Error:", error.message);
    }
  };

  const fetchWeather = async (searchCity) => {
    if (!searchCity) return;
    try {
      const API_KEY = "YOUR_WEATHER_API_KEY"; // Apni OpenWeather API Key yahan dalein
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();
      if (response.ok) {
        setWeatherData(data);
      } else {
        alert(data.message || "City not found!");
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  if (loading) {
    return (
      <div className={styles.loadingContainer}>
        <h2>Loading...</h2>
      </div>
    );
  }

  // Agar user logged in nahi hai toh Login/Signup Page dikhao
  if (!user) {
    return <Auth onLoginSuccess={() => {}} />;
  }

  // User logged in hone par main Dashboard
  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        <h1>Weather Dashboard</h1>
        <div className={styles.userInfo}>
          <span>Welcome, {user.displayName || user.email}</span>
          <button onClick={handleLogout} className={styles.logoutBtn}>
            Logout
          </button>
        </div>
      </header>

      <main className={styles.mainContent}>
        <div className={styles.searchControls}>
          <SearchBar 
            city={city} 
            setCity={setCity} 
            onSearch={() => fetchWeather(city)} 
          />
          <LocationBtn onLocationFetch={(coords) => fetchWeather(coords)} />
        </div>

        {weatherData && <WeatherCard data={weatherData} />}
      </main>
    </div>
  );
}

export default App;