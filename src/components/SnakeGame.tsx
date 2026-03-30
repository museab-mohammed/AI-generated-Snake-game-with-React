import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const GAME_SPEED = 100;

type Point = { x: number; y: number };

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  
  const directionRef = useRef(direction);
  const gameContainerRef = useRef<HTMLDivElement>(null);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood: Point;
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
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(true);
    setIsPaused(false);
    if (gameContainerRef.current) {
      gameContainerRef.current.focus();
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (!hasStarted && e.key !== ' ') return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (directionRef.current.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (directionRef.current.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (directionRef.current.x === 0) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (gameOver || !hasStarted) resetGame();
          else setIsPaused(prev => !prev);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver, hasStarted]);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  useEffect(() => {
    if (gameOver || isPaused || !hasStarted) return;

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE ||
          prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const gameInterval = setInterval(moveSnake, GAME_SPEED);
    return () => clearInterval(gameInterval);
  }, [direction, food, gameOver, isPaused, hasStarted, generateFood]);

  return (
    <div 
      className="flex flex-col items-center justify-center w-full max-w-2xl mx-auto outline-none font-digital"
      tabIndex={0}
      ref={gameContainerRef}
    >
      <div className="flex justify-between items-end w-full mb-4 border-b-4 border-fuchsia-500 pb-2">
        <div 
          className="text-cyan-400 text-4xl md:text-5xl font-bold glitch-text"
          data-text={`CYCLES: ${score.toString().padStart(4, '0')}`}
        >
          CYCLES: {score.toString().padStart(4, '0')}
        </div>
        <div className="text-fuchsia-500 text-2xl animate-pulse">
          {isPaused ? 'HALTED' : 'EXECUTING'}
        </div>
      </div>

      <div className="relative bg-black border-4 border-cyan-400 p-2 screen-tear w-full aspect-square max-w-[500px]">
        {/* Grid Background */}
        <div 
          className="grid gap-[1px] bg-fuchsia-900/30 w-full h-full"
          style={{ 
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`
          }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isSnake = snake.some(segment => segment.x === x && segment.y === y);
            const isHead = snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            return (
              <div 
                key={i} 
                className={`w-full h-full ${
                  isHead 
                    ? 'bg-fuchsia-500' 
                    : isSnake 
                      ? 'bg-cyan-400' 
                      : isFood 
                        ? 'bg-white animate-ping' 
                        : 'bg-transparent'
                }`}
              />
            );
          })}
        </div>

        {/* Overlays */}
        {(!hasStarted || gameOver) && (
          <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20 border-4 border-fuchsia-500 m-4">
            {gameOver ? (
              <>
                <h2 className="text-5xl md:text-6xl font-black text-fuchsia-500 mb-4 glitch-text text-center" data-text="SYSTEM_FAILURE">SYSTEM_FAILURE</h2>
                <p className="text-cyan-400 text-3xl mb-8">CYCLES_LOGGED: {score}</p>
                <button 
                  onClick={resetGame}
                  className="px-8 py-4 bg-black border-4 border-cyan-400 text-cyan-400 text-3xl hover:bg-cyan-400 hover:text-black transition-colors"
                >
                  [ REBOOT_SEQUENCE ]
                </button>
              </>
            ) : (
              <>
                <h2 className="text-5xl md:text-6xl font-black text-cyan-400 mb-8 glitch-text text-center" data-text="KINETIC_SIM">KINETIC_SIM</h2>
                <button 
                  onClick={resetGame}
                  className="px-8 py-4 bg-black border-4 border-fuchsia-500 text-fuchsia-500 text-3xl hover:bg-fuchsia-500 hover:text-black transition-colors"
                >
                  [ INITIALIZE ]
                </button>
              </>
            )}
            <p className="text-cyan-400/50 text-xl mt-8 text-center">INPUT: [W,A,S,D] OR [ARROWS]<br/>INTERRUPT: [SPACE]</p>
          </div>
        )}
      </div>
    </div>
  );
}
