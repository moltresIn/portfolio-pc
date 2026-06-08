import React, { useState, useEffect, useRef, useCallback } from 'react';
import './SnakeGame.css';

const COLS = 20;
const ROWS = 18;
const CELL = 22;
const W = COLS * CELL;
const H = ROWS * CELL;

const SPEED_START = 220; 
const SPEED_MIN   = 80;
const SPEED_STEP  = 8;  

const rand = (max) => Math.floor(Math.random() * max);
const newFood = (snake) => {
  let pos;
  do { pos = { x: rand(COLS), y: rand(ROWS) }; }
  while (snake.some(s => s.x === pos.x && s.y === pos.y));
  return pos;
};

const INIT_SNAKE = [{ x: 10, y: 9 }, { x: 9, y: 9 }, { x: 8, y: 9 }];
const INIT_DIR   = { x: 1, y: 0 };

const draw = (ctx, snake, food) => {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#003300';
  ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath();
    ctx.moveTo(x * CELL + 0.5, 0);
    ctx.lineTo(x * CELL + 0.5, H);
    ctx.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath();
    ctx.moveTo(0, y * CELL + 0.5);
    ctx.lineTo(W, y * CELL + 0.5);
    ctx.stroke();
  }

  ctx.fillStyle = '#c00';
  ctx.fillRect(food.x * CELL + 3, food.y * CELL + 3, CELL - 6, CELL - 6);

  snake.forEach((seg, i) => {
    ctx.fillStyle = i === 0 ? '#0f0' : '#0a0';
    ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2);
  });
};

const SnakeGame = () => {
  const canvasRef  = useRef(null);
  const snakeRef   = useRef(INIT_SNAKE.map(p => ({ ...p })));
  const foodRef    = useRef({ x: 15, y: 9 });
  const dirRef     = useRef(INIT_DIR);
  const statusRef  = useRef('idle');
  const speedRef   = useRef(SPEED_START);
  const intervalRef = useRef(null);

  const [score, setScore]   = useState(0);
  const [best, setBest]     = useState(() => parseInt(localStorage.getItem('snake-best') || '0'));
  const [status, setStatus] = useState('idle');
  const [speed, setSpeed]   = useState(SPEED_START);

  const redraw = useCallback(() => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    draw(ctx, snakeRef.current, foodRef.current);
  }, []);

  const startInterval = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (statusRef.current !== 'running') return;

      const d = dirRef.current;
      const s = snakeRef.current;
      const head = { x: s[0].x + d.x, y: s[0].y + d.y };

      if (head.x < 0 || head.x >= COLS || head.y < 0 || head.y >= ROWS ||
          s.some(seg => seg.x === head.x && seg.y === head.y)) {
        statusRef.current = 'dead';
        setStatus('dead');
        redraw();
        return;
      }

      const ate = head.x === foodRef.current.x && head.y === foodRef.current.y;
      snakeRef.current = ate ? [head, ...s] : [head, ...s.slice(0, -1)];

      if (ate) {
        const f = newFood(snakeRef.current);
        foodRef.current = f;

        setScore(prev => {
          const next = prev + 10;
          setBest(b => { const nb = Math.max(b, next); localStorage.setItem('snake-best', nb); return nb; });
          return next;
        });

        const newSpeed = Math.max(SPEED_MIN, speedRef.current - SPEED_STEP);
        if (newSpeed !== speedRef.current) {
          speedRef.current = newSpeed;
          setSpeed(newSpeed);
          startInterval();
        }
      }

      redraw();
    }, speedRef.current);
  }, [redraw]);

  const reset = useCallback(() => {
    const s = INIT_SNAKE.map(p => ({ ...p }));
    const f = newFood(s);
    snakeRef.current  = s;
    foodRef.current   = f;
    dirRef.current    = { ...INIT_DIR };
    speedRef.current  = SPEED_START;
    statusRef.current = 'running';
    setScore(0);
    setSpeed(SPEED_START);
    setStatus('running');
    redraw();
    startInterval();
  }, [redraw, startInterval]);

  useEffect(() => { redraw(); }, [redraw]);

  useEffect(() => () => { if (intervalRef.current) clearInterval(intervalRef.current); }, []);

  useEffect(() => {
    const onKey = (e) => {
      const map = {
        ArrowUp:    { x: 0, y: -1 }, ArrowDown:  { x: 0, y:  1 },
        ArrowLeft:  { x: -1, y: 0 }, ArrowRight: { x: 1, y:  0 },
        w: { x: 0, y: -1 }, s: { x: 0, y: 1 },
        a: { x: -1, y: 0 }, d: { x: 1, y: 0 },
      };
      if (map[e.key]) {
        e.preventDefault();
        const next = map[e.key];
        const cur  = dirRef.current;
        if (next.x === -cur.x && next.y === -cur.y) return;
        dirRef.current = next;
      }
      if (e.key === ' ') {
        e.preventDefault();
        if (statusRef.current === 'running') {
          statusRef.current = 'paused';
          setStatus('paused');
        } else if (statusRef.current === 'paused') {
          statusRef.current = 'running';
          setStatus('running');
          startInterval();
        } else {
          reset();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [reset, startInterval]);

  const level = Math.floor((SPEED_START - speed) / SPEED_STEP) + 1;

  return (
    <div className="snake-game">
      <div className="snake-header">
        <span>SCORE: {score}</span>
        <span>LVL: {level}</span>
        <span>BEST: {best}</span>
      </div>

      <div className="snake-canvas-wrap">
        <canvas ref={canvasRef} width={W} height={H} className="snake-canvas" />

        {status !== 'running' && (
          <div className="snake-overlay">
            {status === 'idle'   && <><div className="snake-msg">SNAKE</div><div className="snake-sub">Press SPACE to start</div></>}
            {status === 'paused' && <><div className="snake-msg">PAUSED</div><div className="snake-sub">Press SPACE to resume</div></>}
            {status === 'dead'   && <><div className="snake-msg">GAME OVER</div><div className="snake-score">Score: {score}</div><div className="snake-sub">Press SPACE to restart</div></>}
          </div>
        )}
      </div>

      <div className="snake-footer">Arrow keys / WASD · SPACE to pause</div>
    </div>
  );
};

export default SnakeGame;
