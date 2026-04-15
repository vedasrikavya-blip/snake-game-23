import React, { useEffect, useRef, useState, useCallback } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 150;

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState(INITIAL_SNAKE);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [isGameOver, setIsGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(true);

  const generateFood = useCallback(() => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = snake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, [snake]);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(generateFood());
    setIsGameOver(false);
    setScore(0);
    setIsPaused(false);
  };

  const handleKeyPress = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowUp':
        if (direction.y === 0) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
        if (direction.y === 0) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
        if (direction.x === 0) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
        if (direction.x === 0) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [direction]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (isGameOver || isPaused) return;

    const moveSnake = () => {
      const newSnake = [...snake];
      const head = { x: newSnake[0].x + direction.x, y: newSnake[0].y + direction.y };

      if (
        head.x < 0 || head.x >= GRID_SIZE ||
        head.y < 0 || head.y >= GRID_SIZE ||
        newSnake.some(segment => segment.x === head.x && segment.y === head.y)
      ) {
        setIsGameOver(true);
        if (score > highScore) setHighScore(score);
        return;
      }

      newSnake.unshift(head);

      if (head.x === food.x && head.y === food.y) {
        setScore(s => s + 10);
        setFood(generateFood());
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    };

    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [snake, direction, food, isGameOver, isPaused, score, highScore, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#00FFFF' : '#008888';
      ctx.fillRect(segment.x * cellSize, segment.y * cellSize, cellSize, cellSize);
    });

    ctx.fillStyle = '#FF00FF';
    ctx.fillRect(food.x * cellSize, food.y * cellSize, cellSize, cellSize);

  }, [snake, food]);

  return (
    <div className="border-4 border-cyan p-6 bg-black text-magenta font-sans uppercase relative screen-tear w-full max-w-[600px]">
      <div className="flex justify-between mb-6 border-b-4 border-magenta pb-4">
        <div className="font-pixel text-[10px] md:text-xs">DATA_COLLECTED: <span className="text-cyan">{score}</span></div>
        <div className="font-pixel text-[10px] md:text-xs">MAX_EFFICIENCY: <span className="text-cyan">{highScore}</span></div>
      </div>
      
      <div className="border-4 border-magenta p-2 relative bg-black">
        <canvas
          ref={canvasRef}
          width={400}
          height={400}
          className="w-full aspect-square bg-black block"
        />
        
        {(isGameOver || isPaused) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center border-4 border-cyan m-4 p-4 text-center">
            <div className="glitch text-2xl md:text-4xl font-pixel mb-8" data-text={isGameOver ? "SYSTEM_FAILURE" : "SYSTEM_HALTED"}>
              {isGameOver ? "SYSTEM_FAILURE" : "SYSTEM_HALTED"}
            </div>
            <button 
              onClick={isGameOver ? resetGame : () => setIsPaused(false)}
              className="border-4 border-magenta px-6 py-4 text-cyan hover:bg-magenta hover:text-black font-pixel text-xs transition-colors uppercase"
            >
              {isGameOver ? "REBOOT_SEQUENCE" : "RESUME_EXECUTION"}
            </button>
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-between items-center">
        <span className="text-cyan animate-pulse font-pixel text-[10px]">AWAITING_INPUT...</span>
        <button 
          onClick={() => setIsPaused(!isPaused)} 
          className="border-2 border-cyan px-4 py-2 hover:bg-cyan hover:text-black font-pixel text-[10px]"
        >
          {isPaused ? 'OVERRIDE' : 'HALT'}
        </button>
      </div>
    </div>
  );
};
