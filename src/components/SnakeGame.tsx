import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

interface Point {
  x: number;
  y: number;
}

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const lastUpdateRef = useRef<number>(0);
  const nextDirectionRef = useRef<Point>(INITIAL_DIRECTION);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    nextDirectionRef.current = INITIAL_DIRECTION;
    setFood(generateFood(INITIAL_SNAKE));
    setScore(0);
    setIsGameOver(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
          if (direction.y === 0) nextDirectionRef.current = { x: 0, y: -1 };
          break;
        case 'ArrowDown':
          if (direction.y === 0) nextDirectionRef.current = { x: 0, y: 1 };
          break;
        case 'ArrowLeft':
          if (direction.x === 0) nextDirectionRef.current = { x: -1, y: 0 };
          break;
        case 'ArrowRight':
          if (direction.x === 0) nextDirectionRef.current = { x: 1, y: 0 };
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction]);

  const update = useCallback((time: number) => {
    if (!isPlaying || isGameOver) return;

    if (time - lastUpdateRef.current < BASE_SPEED - Math.min(score * 2, 100)) {
      requestAnimationFrame(update);
      return;
    }
    lastUpdateRef.current = time;

    setDirection(nextDirectionRef.current);
    const head = { 
      x: snake[0].x + nextDirectionRef.current.x, 
      y: snake[0].y + nextDirectionRef.current.y 
    };

    // Collision check
    if (
      head.x < 0 || head.x >= GRID_SIZE || 
      head.y < 0 || head.y >= GRID_SIZE ||
      snake.some(segment => segment.x === head.x && segment.y === head.y)
    ) {
      setIsGameOver(true);
      setIsPlaying(false);
      return;
    }

    const newSnake = [head, ...snake];
    if (head.x === food.x && head.y === food.y) {
      setScore(s => s + 10);
      setFood(generateFood(newSnake));
    } else {
      newSnake.pop();
    }
    setSnake(newSnake);

    requestAnimationFrame(update);
  }, [snake, food, isPlaying, isGameOver, score, generateFood]);

  useEffect(() => {
    if (isPlaying && !isGameOver) {
      requestAnimationFrame(update);
    }
  }, [isPlaying, isGameOver, update]);

  useEffect(() => {
    if (score > highScore) setHighScore(score);
  }, [score, highScore]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#0a0a0c';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 243, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, i) => {
      const x = segment.x * cellSize;
      const y = segment.y * cellSize;
      
      // Neon glow
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#00f3ff';
      ctx.fillStyle = '#00f3ff';
      
      // Body pieces
      const padding = 1;
      ctx.fillRect(x + padding, y + padding, cellSize - padding * 2, cellSize - padding * 2);
      
      // Reset shadow for next draw
      ctx.shadowBlur = 0;
    });

    // Draw food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff00ff';
    ctx.fillStyle = '#ff00ff';
    const foodX = food.x * cellSize + cellSize / 2;
    const foodY = food.y * cellSize + cellSize / 2;
    ctx.beginPath();
    ctx.arc(foodX, foodY, cellSize / 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="relative p-1 bg-[#222] border-2 border-[#333] shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="relative bg-[#111]"
        />

        <AnimatePresence>
          {(!isPlaying || isGameOver) && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-10"
            >
              <h2 className="text-4xl font-bold mb-4 tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#00f3ff] to-[#ff00ff]">
                {isGameOver ? 'SYSTEM_FAIL' : 'SYNTH_SNAKE'}
              </h2>
              {isGameOver && (
                <p className="text-zinc-500 mb-6 font-mono uppercase text-xs tracking-widest leading-loose">
                   Memory Corrupt // Final: {score.toString().padStart(8, '0')}
                </p>
              )}
              <button
                onClick={resetGame}
                className="px-8 py-3 border-2 border-[#00f3ff] text-[#00f3ff] font-bold uppercase tracking-widest hover:bg-[#00f3ff]/10 transition-colors shadow-[0_0_15px_rgba(0,243,255,0.3)]"
              >
                {isGameOver ? 'REBOOT' : 'INITIALIZE'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex gap-12">
        <div className="text-center">
          <div className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-1">Current Score</div>
          <div className="text-3xl font-mono text-[#00f3ff]">{score.toString().padStart(8, '0')}</div>
        </div>
        <div className="text-center">
          <div className="text-[10px] uppercase tracking-[0.2em] opacity-40 mb-1">High Score</div>
          <div className="text-3xl font-mono text-[#ff00ff]">{highScore.toString().padStart(8, '0')}</div>
        </div>
      </div>
    </div>
  );
}
