import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import styles from './TypingGame.module.css';

const WORDS = [
  'function', 'const', 'return', 'export', 'import', 'component',
  'state', 'effect', 'props', 'render', 'async', 'await',
  'promise', 'array', 'object', 'string', 'number', 'boolean',
  'interface', 'type', 'class', 'extends', 'implements', 'module',
  'default', 'console', 'debug', 'error', 'warning', 'success'
];

const GAME_DURATION = 30; // seconds

function getRandomWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function TypingGame() {
  const [gameState, setGameState] = useState('idle'); // idle, playing, finished
  const [currentWord, setCurrentWord] = useState(getRandomWord());
  const [userInput, setUserInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [wpm, setWpm] = useState(0);
  const [bestWpm, setBestWpm] = useLocalStorage('typing-bestwpm', 0);
  const [wordsTyped, setWordsTyped] = useState(0);

  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const startTimeRef = useRef(null);

  const startGame = useCallback(() => {
    setGameState('playing');
    setCurrentWord(getRandomWord());
    setUserInput('');
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setWordsTyped(0);
    setWpm(0);
    startTimeRef.current = Date.now();
    inputRef.current?.focus();
  }, []);

  const endGame = useCallback(() => {
    setGameState('finished');
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    const elapsedMinutes = GAME_DURATION / 60;
    const finalWpm = Math.round(wordsTyped / elapsedMinutes);
    setWpm(finalWpm);

    if (finalWpm > bestWpm) {
      setBestWpm(finalWpm);
    }
  }, [wordsTyped, bestWpm, setBestWpm]);

  useEffect(() => {
    if (gameState === 'playing') {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            endGame();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => {
        if (timerRef.current) {
          clearInterval(timerRef.current);
        }
      };
    }
  }, [gameState, endGame]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setUserInput(value);

    if (value === currentWord) {
      setScore((prev) => prev + currentWord.length * 10);
      setWordsTyped((prev) => prev + 1);
      setCurrentWord(getRandomWord());
      setUserInput('');
    }
  };

  const handleKeyDown = (e) => {
    if (gameState !== 'playing' && (e.code === 'Space' || e.code === 'Enter')) {
      e.preventDefault();
      startGame();
    }
  };

  const getCharacterClass = (char, index) => {
    if (index >= userInput.length) return styles.pending;
    return userInput[index] === char ? styles.correct : styles.incorrect;
  };

  return (
    <div className={styles.container} onKeyDown={handleKeyDown} tabIndex={0}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.label}>TIME:</span>
          <span className={`${styles.value} ${timeLeft <= 10 ? styles.warning : ''}`}>
            {timeLeft}s
          </span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>SCORE:</span>
          <span className={styles.value}>{score}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>WORDS:</span>
          <span className={styles.value}>{wordsTyped}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>BEST WPM:</span>
          <span className={styles.value}>{bestWpm}</span>
        </div>
      </div>

      <div className={styles.gameArea}>
        {gameState === 'idle' && (
          <div className={styles.startScreen}>
            <p className={styles.instructions}>
              Type the words as fast as you can!
            </p>
            <p className={styles.subInstructions}>
              {GAME_DURATION} seconds on the clock
            </p>
            <button className={styles.startBtn} onClick={startGame}>
              PRESS START
            </button>
          </div>
        )}

        {gameState === 'playing' && (
          <div className={styles.playArea}>
            <div className={styles.wordDisplay}>
              {currentWord.split('').map((char, index) => (
                <span key={index} className={getCharacterClass(char, index)}>
                  {char}
                </span>
              ))}
            </div>
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={handleInputChange}
              className={styles.input}
              autoFocus
              autoComplete="off"
              autoCapitalize="off"
              spellCheck="false"
            />
            <p className={styles.hint}>
              &gt; Type the word and it auto-submits
            </p>
          </div>
        )}

        {gameState === 'finished' && (
          <div className={styles.resultsScreen}>
            <p className={styles.resultsTitle}>TIME'S UP!</p>
            <div className={styles.resultStats}>
              <div className={styles.resultStat}>
                <span className={styles.resultLabel}>Words Per Minute</span>
                <span className={styles.resultValue}>{wpm}</span>
              </div>
              <div className={styles.resultStat}>
                <span className={styles.resultLabel}>Words Typed</span>
                <span className={styles.resultValue}>{wordsTyped}</span>
              </div>
              <div className={styles.resultStat}>
                <span className={styles.resultLabel}>Score</span>
                <span className={styles.resultValue}>{score}</span>
              </div>
            </div>
            {wpm >= bestWpm && wpm > 0 && (
              <p className={styles.newRecord}>NEW RECORD!</p>
            )}
            <button className={styles.startBtn} onClick={startGame}>
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
