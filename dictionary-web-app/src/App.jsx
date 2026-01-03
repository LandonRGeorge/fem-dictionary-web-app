import { useState, useEffect } from 'react';
import Header from './components/Header/Header';
import SearchBar from './components/SearchBar/SearchBar';
import WordDefinition from './components/WordDefinition/WordDefinition';
import { fetchWordDefinition } from './utils/dictionaryApi';
import styles from './App.module.css';

function App() {
  const [theme, setTheme] = useState('light');
  const [font, setFont] = useState('sans');
  const [wordData, setWordData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.body.className = `font-${font}`;
  }, [font]);

  const handleThemeToggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const handleFontChange = (newFont) => {
    setFont(newFont);
  };

  const handleSearch = async (word) => {
    setLoading(true);
    setError(null);
    setWordData(null);

    try {
      const data = await fetchWordDefinition(word);
      setWordData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <Header
        currentFont={font}
        onFontChange={handleFontChange}
        currentTheme={theme}
        onThemeToggle={handleThemeToggle}
      />

      <SearchBar onSearch={handleSearch} />

      {loading && <p className={styles.message}>Loading...</p>}

      {error && (
        <div className={styles.error}>
          <p className={styles.errorTitle}>No Definitions Found</p>
          <p className={styles.errorText}>
            Sorry, we couldn't find definitions for the word you were looking for.
            You can try the search again or head to the web instead.
          </p>
        </div>
      )}

      {wordData && <WordDefinition data={wordData} />}
    </div>
  );
}

export default App;