import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Swal from 'sweetalert2';
import { FaSearch, FaSpinner } from 'react-icons/fa';
import styles from './SearchBar.module.css';

const SearchBar = ({ onSearch, loading }) => {
  const [city, setCity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() === '') {
      Swal.fire({
        icon: 'warning',
        title: 'Oops...',
        text: 'Please enter a city name!',
        background: '#1e293b',
        color: '#f1f5f9',
        confirmButtonColor: '#60a5fa',
      });
      return;
    }
    onSearch(city.trim());
    setCity('');
  };

  return (
    <motion.form 
      className={styles.searchForm}
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className={styles.searchWrapper}>
        <FaSearch className={styles.searchIcon} />
        <input
          type="text"
          className={styles.searchInput}
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit" className={styles.searchBtn} disabled={loading}>
          {loading ? <FaSpinner className={styles.spinner} /> : 'Search'}
        </button>
      </div>
    </motion.form>
  );
};

export default SearchBar;