import { useState, useEffect } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import styles from './MemoryMatch.module.css';

const ICONS = ['★', '♦', '♥', '♠', '●', '■', '▲', '◆'];

function shuffleArray(array) {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
}

function createCards() {
  const pairs = [...ICONS, ...ICONS];
  const shuffled = shuffleArray(pairs);
  return shuffled.map((icon, index) => ({
    id: index,
    icon,
    isFlipped: false,
    isMatched: false
  }));
}

export default function MemoryMatch() {
  const [cards, setCards] = useState(createCards);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);
  const [gameState, setGameState] = useState('playing'); // playing, won
  const [bestScore, setBestScore] = useLocalStorage('memory-bestscore', null);

  const handleCardClick = (cardId) => {
    if (isLocked) return;

    const card = cards.find((c) => c.id === cardId);
    if (card.isFlipped || card.isMatched) return;

    const newCards = cards.map((c) =>
      c.id === cardId ? { ...c, isFlipped: true } : c
    );
    setCards(newCards);

    const newFlipped = [...flippedCards, cardId];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves((prev) => prev + 1);
      setIsLocked(true);

      const [first, second] = newFlipped;
      const firstCard = newCards.find((c) => c.id === first);
      const secondCard = newCards.find((c) => c.id === second);

      if (firstCard.icon === secondCard.icon) {
        // Match found
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first || c.id === second ? { ...c, isMatched: true } : c
            )
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.id === first || c.id === second ? { ...c, isFlipped: false } : c
            )
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 1000);
      }
    }
  };

  useEffect(() => {
    if (cards.every((card) => card.isMatched)) {
      setGameState('won');
      if (bestScore === null || moves < bestScore) {
        setBestScore(moves);
      }
    }
  }, [cards, moves, bestScore, setBestScore]);

  const resetGame = () => {
    setCards(createCards());
    setFlippedCards([]);
    setMoves(0);
    setIsLocked(false);
    setGameState('playing');
  };

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.label}>MOVES:</span>
          <span className={styles.value}>{moves}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>BEST:</span>
          <span className={styles.value}>{bestScore ?? '-'}</span>
        </div>
      </div>

      <div className={styles.grid}>
        {cards.map((card) => (
          <button
            key={card.id}
            className={`${styles.card} ${card.isFlipped ? styles.flipped : ''} ${card.isMatched ? styles.matched : ''}`}
            onClick={() => handleCardClick(card.id)}
            disabled={card.isMatched}
          >
            <div className={styles.cardInner}>
              <div className={styles.cardFront}>?</div>
              <div className={styles.cardBack}>{card.icon}</div>
            </div>
          </button>
        ))}
      </div>

      {gameState === 'won' && (
        <div className={styles.winOverlay}>
          <p className={styles.winText}>YOU WIN!</p>
          <p className={styles.winScore}>Completed in {moves} moves</p>
          {moves === bestScore && (
            <p className={styles.newBest}>NEW BEST!</p>
          )}
          <button className={styles.playAgainBtn} onClick={resetGame}>
            PLAY AGAIN
          </button>
        </div>
      )}

      <button className={styles.resetBtn} onClick={resetGame}>
        RESTART
      </button>
    </div>
  );
}
