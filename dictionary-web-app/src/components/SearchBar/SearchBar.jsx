import { useState } from 'react';
import styles from './SearchBar.module.css';

function SearchBar({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (searchTerm.trim() === '') {
      setError(true);
      return;
    }

    setError(false);
    onSearch(searchTerm.trim());
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
    if (error) {
      setError(false);
    }
  };

  return (
    <div className={styles.searchContainer}>
      <form onSubmit={handleSubmit}>
        <div className={`${styles.searchWrapper} ${error ? styles.error : ''}`}>
          <input
            type="text"
            value={searchTerm}
            onChange={handleChange}
            placeholder="Search for any word..."
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchButton} aria-label="Search">
            <img src="/images/icon-search.svg" alt="" />
          </button>
        </div>
      </form>

      {error && (
        <p className={styles.errorMessage}>Whoops, can't be empty...</p>
      )}
    </div>
  );
}

export default SearchBar;