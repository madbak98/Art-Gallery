"use client";

import { useEffect, useRef, useState } from "react";

type Point = { x: number; y: number };
type Dir = "up" | "down" | "left" | "right";

const GRID = 16;
const TICK_MS = 120;
const OPPOSITE: Record<Dir, Dir> = {
  up: "down",
  down: "up",
  left: "right",
  right: "left",
};

function randomFood(snake: Point[]): Point {
  const taken = new Set(snake.map((p) => `${p.x},${p.y}`));
  let spot: Point;
  do {
    spot = {
      x: Math.floor(Math.random() * GRID),
      y: Math.floor(Math.random() * GRID),
    };
  } while (taken.has(`${spot.x},${spot.y}`));
  return spot;
}

function initialSnake(): Point[] {
  const mid = Math.floor(GRID / 2);
  return [
    { x: mid, y: mid },
    { x: mid - 1, y: mid },
    { x: mid - 2, y: mid },
  ];
}

export default function SnakeGame() {
  const [snake, setSnake] = useState<Point[]>(initialSnake);
  const [food, setFood] = useState<Point>({ x: 11, y: 8 });
  const [dir, setDir] = useState<Dir>("right");
  const [score, setScore] = useState(0);
  const [high, setHigh] = useState(0);
  const [running, setRunning] = useState(false);
  const [dead, setDead] = useState(false);
  const [flash, setFlash] = useState(false);

  const dirRef = useRef<Dir>("right");
  const pendingRef = useRef<Dir | null>(null);
  const snakeRef = useRef(snake);
  const foodRef = useRef(food);
  const runningRef = useRef(running);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const saved = Number(localStorage.getItem("nib-high") || "0");
    if (!Number.isNaN(saved)) setHigh(saved);
  }, []);

  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);
  useEffect(() => {
    foodRef.current = food;
  }, [food]);
  useEffect(() => {
    runningRef.current = running;
  }, [running]);
  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  const queueDir = (next: Dir) => {
    const current = pendingRef.current ?? dirRef.current;
    if (next === OPPOSITE[current]) return;
    pendingRef.current = next;
    if (!runningRef.current && !dead) {
      setDir(next);
      setRunning(true);
    }
  };

  const restart = () => {
    const next = initialSnake();
    const bite = randomFood(next);
    setSnake(next);
    setFood(bite);
    setDir("right");
    dirRef.current = "right";
    pendingRef.current = null;
    setScore(0);
    setDead(false);
    setRunning(true);
    setFlash(false);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const map: Record<string, Dir> = {
        ArrowUp: "up",
        ArrowDown: "down",
        ArrowLeft: "left",
        ArrowRight: "right",
        w: "up",
        s: "down",
        a: "left",
        d: "right",
      };
      const next = map[e.key] ?? map[e.key.toLowerCase()];
      if (!next) {
        if (e.key === " " || e.key === "Enter") {
          e.preventDefault();
          if (dead) restart();
          else setRunning((r) => !r);
        }
        return;
      }
      e.preventDefault();
      queueDir(next);
    };
    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [dead]);

  useEffect(() => {
    if (!running || dead) return;
    const id = window.setInterval(() => {
      const nextDir = pendingRef.current ?? dirRef.current;
      pendingRef.current = null;
      dirRef.current = nextDir;
      setDir(nextDir);

      const body = snakeRef.current;
      const head = body[0];
      const nextHead = {
        x: head.x + (nextDir === "left" ? -1 : nextDir === "right" ? 1 : 0),
        y: head.y + (nextDir === "up" ? -1 : nextDir === "down" ? 1 : 0),
      };

      const hitWall =
        nextHead.x < 0 ||
        nextHead.y < 0 ||
        nextHead.x >= GRID ||
        nextHead.y >= GRID;
      const hitSelf = body.some((p) => p.x === nextHead.x && p.y === nextHead.y);

      if (hitWall || hitSelf) {
        setDead(true);
        setRunning(false);
        setFlash(true);
        window.setTimeout(() => setFlash(false), 420);
        return;
      }

      const ate =
        nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
      const grown = [nextHead, ...body];
      if (!ate) grown.pop();

      setSnake(grown);
      if (ate) {
        const bite = randomFood(grown);
        setFood(bite);
        setScore((s) => {
          const n = s + 1;
          setHigh((h) => {
            const best = Math.max(h, n);
            localStorage.setItem("nib-high", String(best));
            return best;
          });
          return n;
        });
      }
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [running, dead]);

  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.hypot(dx, dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) queueDir(dx > 0 ? "right" : "left");
    else queueDir(dy > 0 ? "down" : "up");
  };

  return (
    <main className="nib-shell">
      <div className="nib-glow nib-glow-a" aria-hidden />
      <div className="nib-glow nib-glow-b" aria-hidden />
      <div className="nib-noise" aria-hidden />

      <header className="nib-top">
        <div className="nib-brand">
          <span className="nib-mark">NIB</span>
          <span className="nib-tag">pocket snake</span>
        </div>
        <div className="nib-scores">
          <div>
            <span>score</span>
            <strong>{score}</strong>
          </div>
          <div>
            <span>best</span>
            <strong>{high}</strong>
          </div>
        </div>
      </header>

      <section
        className={`nib-stage${flash ? " is-flash" : ""}${dead ? " is-dead" : ""}`}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        aria-label="Snake playfield"
      >
        <div
          className="nib-grid"
          style={{ gridTemplateColumns: `repeat(${GRID}, 1fr)` }}
        >
          {Array.from({ length: GRID * GRID }, (_, i) => {
            const x = i % GRID;
            const y = Math.floor(i / GRID);
            const si = snake.findIndex((p) => p.x === x && p.y === y);
            const isFood = food.x === x && food.y === y;
            let cls = "nib-cell";
            if (si === 0) cls += " is-head";
            else if (si > 0) cls += " is-body";
            if (isFood) cls += " is-food";
            return <div key={i} className={cls} />;
          })}
        </div>

        {!running && !dead && (
          <div className="nib-overlay">
            <p>{score > 0 ? "Paused" : "Swipe or tap arrows"}</p>
            <button type="button" className="nib-cta" onClick={() => setRunning(true)}>
              {score > 0 ? "Resume" : "Play"}
            </button>
          </div>
        )}

        {dead && (
          <div className="nib-overlay">
            <p className="nib-over">Game over</p>
            <strong className="nib-final">{score}</strong>
            <button type="button" className="nib-cta" onClick={restart}>
              Again
            </button>
          </div>
        )}
      </section>

      <div className="nib-pad" role="group" aria-label="Direction pad">
        <button
          type="button"
          className="nib-btn nib-up"
          aria-label="Up"
          onClick={() => queueDir("up")}
        >
          ▲
        </button>
        <button
          type="button"
          className="nib-btn nib-left"
          aria-label="Left"
          onClick={() => queueDir("left")}
        >
          ◀
        </button>
        <button
          type="button"
          className="nib-btn nib-down"
          aria-label="Down"
          onClick={() => queueDir("down")}
        >
          ▼
        </button>
        <button
          type="button"
          className="nib-btn nib-right"
          aria-label="Right"
          onClick={() => queueDir("right")}
        >
          ▶
        </button>
      </div>

      <footer className="nib-foot">
        <button
          type="button"
          className="nib-ghost"
          onClick={() => (dead ? restart() : setRunning((r) => !r))}
        >
          {dead ? "Restart" : running ? "Pause" : score > 0 ? "Resume" : "Start"}
        </button>
        <span>WASD · arrows · swipe</span>
      </footer>
    </main>
  );
}
