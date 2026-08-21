import React from 'react';
import styles from './SearchBar.module.css';

function SearchBar({ city, setCity, onSearch }) {
  const handleSubmit = (e) => {
    e.preventDefault(); // Page refresh hone se rokega
    if (city.trim()) {
      onSearch();
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.searchForm}>
      <input
        type="text"
        placeholder="Search city..."
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className={styles.searchInput}
      />
      <button type="submit" className={styles.searchBtn}>Search</button>
    </form>
  );
}

export default SearchBar;