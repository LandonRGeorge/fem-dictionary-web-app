import styles from './WordDefinition.module.css';

function WordDefinition({ data }) {
  // Get the first phonetic with audio, or just the first phonetic
  const phoneticWithAudio = data.phonetics?.find(p => p.audio) || data.phonetics?.[0];
  const phonetic = phoneticWithAudio?.text || data.phonetic || '';
  const audioUrl = phoneticWithAudio?.audio || '';

  const playAudio = () => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play();
    }
  };

  return (
    <div className={styles.container}>
      {/* Word Header */}
      <div className={styles.wordHeader}>
        <div>
          <h1 className={styles.word}>{data.word}</h1>
          {phonetic && <p className={styles.phonetic}>{phonetic}</p>}
        </div>

        {audioUrl && (
          <button
            onClick={playAudio}
            className={styles.playButton}
            aria-label="Play pronunciation"
          >
            <img src="/images/icon-play.svg" alt="" />
          </button>
        )}
      </div>

      {/* Meanings */}
      {data.meanings?.map((meaning, index) => (
        <div key={index} className={styles.meaning}>
          <div className={styles.partOfSpeechHeader}>
            <h2 className={styles.partOfSpeech}>{meaning.partOfSpeech}</h2>
            <div className={styles.line}></div>
          </div>

          <h3 className={styles.sectionTitle}>Meaning</h3>
          <ul className={styles.definitionList}>
            {meaning.definitions?.map((def, defIndex) => (
              <li key={defIndex} className={styles.definition}>
                <p>{def.definition}</p>
                {def.example && (
                  <p className={styles.example}>"{def.example}"</p>
                )}
              </li>
            ))}
          </ul>

          {meaning.synonyms?.length > 0 && (
            <div className={styles.synonyms}>
              <span className={styles.sectionTitle}>Synonyms</span>
              <span className={styles.synonymList}>
                {meaning.synonyms.join(', ')}
              </span>
            </div>
          )}
        </div>
      ))}

      {/* Source */}
      {data.sourceUrls?.length > 0 && (
        <div className={styles.source}>
          <span className={styles.sourceLabel}>Source</span>
          <a
            href={data.sourceUrls[0]}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.sourceLink}
          >
            {data.sourceUrls[0]}
            <img src="/images/icon-new-window.svg" alt="" className={styles.linkIcon} />
          </a>
        </div>
      )}
    </div>
  );
}

export default WordDefinition;