import { useEffect, useRef, useState, useCallback } from 'react';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import styles from './Snake.module.css';

const GRID_SIZE = 20;
const CELL_SIZE = 15;
const INITIAL_SPEED = 150;

const DIRECTIONS = {
  ArrowUp: { x: 0, y: -1 },
  ArrowDown: { x: 0, y: 1 },
  ArrowLeft: { x: -1, y: 0 },
  ArrowRight: { x: 1, y: 0 },
  KeyW: { x: 0, y: -1 },
  KeyS: { x: 0, y: 1 },
  KeyA: { x: -1, y: 0 },
  KeyD: { x: 1, y: 0 }
};

export default function Snake() {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('idle'); // idle, playing, gameover
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useLocalStorage('snake-highscore', 0);

  const snakeRef = useRef([{ x: 10, y: 10 }]);
  const directionRef = useRef({ x: 1, y: 0 });
  const nextDirectionRef = useRef({ x: 1, y: 0 });
  const foodRef = useRef({ x: 15, y: 10 });
  const gameLoopRef = useRef(null);

  const generateFood = useCallback(() => {
    let newFood;
    do {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE)
      };
    } while (snakeRef.current.some((segment) => segment.x === newFood.x && segment.y === newFood.y));
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    snakeRef.current = [{ x: 10, y: 10 }];
    directionRef.current = { x: 1, y: 0 };
    nextDirectionRef.current = { x: 1, y: 0 };
    foodRef.current = generateFood();
    setScore(0);
  }, [generateFood]);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#0f0f23';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = '#1a1a2e';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * CELL_SIZE, 0);
      ctx.lineTo(i * CELL_SIZE, GRID_SIZE * CELL_SIZE);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * CELL_SIZE);
      ctx.lineTo(GRID_SIZE * CELL_SIZE, i * CELL_SIZE);
      ctx.stroke();
    }

    // Draw snake
    snakeRef.current.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00ff00' : '#00aa00';
      ctx.fillRect(
        segment.x * CELL_SIZE + 1,
        segment.y * CELL_SIZE + 1,
        CELL_SIZE - 2,
        CELL_SIZE - 2
      );

      if (index === 0) {
        ctx.shadowColor = '#00ff00';
        ctx.shadowBlur = 10;
        ctx.fillRect(
          segment.x * CELL_SIZE + 1,
          segment.y * CELL_SIZE + 1,
          CELL_SIZE - 2,
          CELL_SIZE - 2
        );
        ctx.shadowBlur = 0;
      }
    });

    // Draw food
    ctx.fillStyle = '#ff6b6b';
    ctx.shadowColor = '#ff6b6b';
    ctx.shadowBlur = 10;
    ctx.fillRect(
      foodRef.current.x * CELL_SIZE + 2,
      foodRef.current.y * CELL_SIZE + 2,
      CELL_SIZE - 4,
      CELL_SIZE - 4
    );
    ctx.shadowBlur = 0;
  }, []);

  const gameLoop = useCallback(() => {
    directionRef.current = nextDirectionRef.current;

    const head = snakeRef.current[0];
    const newHead = {
      x: (head.x + directionRef.current.x + GRID_SIZE) % GRID_SIZE,
      y: (head.y + directionRef.current.y + GRID_SIZE) % GRID_SIZE
    };

    // Check collision with self
    if (snakeRef.current.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
      setGameState('gameover');
      if (score > highScore) {
        setHighScore(score);
      }
      return;
    }

    snakeRef.current.unshift(newHead);

    // Check if food eaten
    if (newHead.x === foodRef.current.x && newHead.y === foodRef.current.y) {
      setScore((prev) => prev + 10);
      foodRef.current = generateFood();
    } else {
      snakeRef.current.pop();
    }

    draw();
  }, [draw, generateFood, highScore, score, setHighScore]);

  const startGame = useCallback(() => {
    resetGame();
    setGameState('playing');
  }, [resetGame]);

  useEffect(() => {
    if (gameState === 'playing') {
      gameLoopRef.current = setInterval(gameLoop, INITIAL_SPEED);
      return () => clearInterval(gameLoopRef.current);
    }
  }, [gameState, gameLoop]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameState !== 'playing') {
        if (e.code === 'Space' || e.code === 'Enter') {
          startGame();
        }
        return;
      }

      const newDirection = DIRECTIONS[e.code];
      if (newDirection) {
        e.preventDefault();
        // Prevent 180-degree turns
        if (
          newDirection.x !== -directionRef.current.x ||
          newDirection.y !== -directionRef.current.y
        ) {
          nextDirectionRef.current = newDirection;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, startGame]);

  useEffect(() => {
    draw();
  }, [draw]);

  return (
    <div className={styles.container}>
      <div className={styles.stats}>
        <div className={styles.stat}>
          <span className={styles.label}>SCORE:</span>
          <span className={styles.value}>{score}</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.label}>HIGH:</span>
          <span className={styles.value}>{highScore}</span>
        </div>
      </div>

      <div className={styles.gameArea}>
        <canvas
          ref={canvasRef}
          width={GRID_SIZE * CELL_SIZE}
          height={GRID_SIZE * CELL_SIZE}
          className={styles.canvas}
        />

        {gameState === 'idle' && (
          <div className={styles.overlay}>
            <p className={styles.instructions}>
              Use WASD or Arrow Keys
            </p>
            <button className={styles.startBtn} onClick={startGame}>
              PRESS START
            </button>
          </div>
        )}

        {gameState === 'gameover' && (
          <div className={styles.overlay}>
            <p className={styles.gameoverText}>GAME OVER</p>
            <p className={styles.finalScore}>Score: {score}</p>
            {score >= highScore && score > 0 && (
              <p className={styles.newHighScore}>NEW HIGH SCORE!</p>
            )}
            <button className={styles.startBtn} onClick={startGame}>
              PLAY AGAIN
            </button>
          </div>
        )}
      </div>

      <div className={styles.mobileControls}>
        <button className={styles.controlBtn} onClick={() => { nextDirectionRef.current = DIRECTIONS.ArrowUp; }}>↑</button>
        <div className={styles.controlRow}>
          <button className={styles.controlBtn} onClick={() => { nextDirectionRef.current = DIRECTIONS.ArrowLeft; }}>←</button>
          <button className={styles.controlBtn} onClick={() => { nextDirectionRef.current = DIRECTIONS.ArrowDown; }}>↓</button>
          <button className={styles.controlBtn} onClick={() => { nextDirectionRef.current = DIRECTIONS.ArrowRight; }}>→</button>
        </div>
      </div>
    </div>
  );
}
