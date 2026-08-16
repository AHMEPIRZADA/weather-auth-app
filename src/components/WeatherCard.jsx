import React from 'react';
import { motion } from 'framer-motion';
import { 
  WiThermometer, WiHumidity, WiStrongWind, WiDaySunny,
  WiCelsius, WiFahrenheit
} from 'react-icons/wi';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { BsFillSunFill, BsFillMoonFill } from 'react-icons/bs';
import styles from './WeatherCard.module.css';

const WeatherCard = ({ weather, unit, setUnit }) => {
  if (!weather) return null;

  const { 
    name, country, temp, feels_like, humidity, wind_speed, 
    uv, aqi, local_time, condition, icon, isDay 
  } = weather;

  const tempDisplay = unit === 'C' ? temp : (temp * 9/5 + 32);
  const feelsDisplay = unit === 'C' ? feels_like : (feels_like * 9/5 + 32);
  const windDisplay = unit === 'C' ? wind_speed : (wind_speed * 0.621371);
  const windUnit = unit === 'C' ? 'km/h' : 'mph';

  return (
    <motion.div 
      className={styles.card}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.cardHeader}>
        <div>
          <h2 className={styles.cityName}>
            <FaMapMarkerAlt className={styles.iconMap} />
            {name}, {country}
          </h2>
          <p className={styles.localTime}>{local_time}</p>
        </div>
        <div className={styles.tempToggle}>
          <button 
            className={`${styles.tempBtn} ${unit === 'C' ? styles.active : ''}`}
            onClick={() => setUnit('C')}
          >
            <WiCelsius />
          </button>
          <button 
            className={`${styles.tempBtn} ${unit === 'F' ? styles.active : ''}`}
            onClick={() => setUnit('F')}
          >
            <WiFahrenheit />
          </button>
        </div>
      </div>

      <div className={styles.weatherMain}>
        <div className={styles.conditionIcon}>
          {isDay ? <BsFillSunFill className={styles.sunIcon} /> : <BsFillMoonFill className={styles.moonIcon} />}
          <img src={icon} alt={condition} className={styles.weatherIcon} />
        </div>
        <div className={styles.tempDisplay}>
          <span className={styles.tempValue}>{Math.round(tempDisplay)}</span>
          <span className={styles.tempUnit}>°{unit}</span>
          <p className={styles.conditionText}>{condition}</p>
        </div>
      </div>

      <div className={styles.detailsGrid}>
        <div className={styles.detailItem}>
          <WiThermometer className={styles.detailIcon} />
          <span>Feels like <strong>{Math.round(feelsDisplay)}°{unit}</strong></span>
        </div>
        <div className={styles.detailItem}>
          <WiHumidity className={styles.detailIcon} />
          <span>Humidity <strong>{humidity}%</strong></span>
        </div>
        <div className={styles.detailItem}>
          <WiStrongWind className={styles.detailIcon} />
          <span>Wind <strong>{Math.round(windDisplay)} {windUnit}</strong></span>
        </div>
        <div className={styles.detailItem}>
          <WiDaySunny className={styles.detailIcon} />
          <span>UV Index <strong>{uv}</strong></span>
        </div>
        <div className={styles.detailItem}>
          <i className="fas fa-leaf" style={{color: '#4ade80', marginRight: '6px'}}></i>
          <span>AQI <strong>{aqi}</strong></span>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherCard;
