import styles from './Header.module.css';

function Header({ currentFont, onFontChange, currentTheme, onThemeToggle }) {
  return (
    <header className={styles.header}>
      <img src="/images/logo.svg" alt="Dictionary" className={styles.logo} />

      <div className={styles.controls}>
        <select
          value={currentFont}
          onChange={(e) => onFontChange(e.target.value)}
          className={styles.fontSelector}
        >
          <option value="sans">Sans Serif</option>
          <option value="serif">Serif</option>
          <option value="mono">Mono</option>
        </select>

        <div className={styles.divider}></div>

        <button
          onClick={onThemeToggle}
          className={styles.themeToggle}
          aria-label="Toggle theme"
        >
          <div className={`${styles.toggleTrack} ${currentTheme === 'dark' ? styles.active : ''}`}>
            <div className={styles.toggleThumb}></div>
          </div>
          <img src="/images/icon-moon.svg" alt="" className={styles.moonIcon} />
        </button>
      </div>
    </header>
  );
}

export default Header;