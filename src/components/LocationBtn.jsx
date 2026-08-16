import React from 'react';
import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';
import styles from './LocationBtn.module.css';

const LocationBtn = ({ onLocation, loading }) => {
  return (
    <motion.button
      className={styles.locationBtn}
      onClick={onLocation}
      disabled={loading}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <FaMapMarkerAlt /> {loading ? 'Getting...' : 'Current Location'}
    </motion.button>
  );
};

export default LocationBtn;