import React, { useState, useEffect, useCallback } from 'react';
import BootSequence from './BootSequence';
import Desktop from './desktop/Desktop';
import Taskbar from './taskbar/Taskbar';
import Window from './window/Window';
import Terminal from './windows/Terminal';
import AboutWindow from './windows/AboutWindow';
import ProjectsWindow from './windows/ProjectsWindow';
import SkillsWindow from './windows/SkillsWindow';
import ContactWindow from './windows/ContactWindow';
import SnakeGame from './windows/SnakeGame';
import Notepad from './windows/Notepad';
import ErrorBoundary from './ErrorBoundary';
import './RetroDesktop.css';

const WALLPAPERS = [
  { label: 'Clouds',   value: '/assets/bg.jpg' },
  { label: 'Teal',     value: null, color: '#008080' },
  { label: 'Desktop',  value: null, color: '#3a6ea5' },
  { label: 'Silver',   value: null, color: '#c0c0c0' },
];

const WINDOW_CONFIG = {
  about:    { title: 'About.exe',                      width: 600, height: 420 },
  projects: { title: 'Projects',                       width: 700, height: 500 },
  skills:   { title: 'Skills.txt - Notepad',           width: 500, height: 420 },
  contact:  { title: 'Contact.app',                    width: 500, height: 460 },
  terminal: { title: 'C:\\WINDOWS\\System32\\cmd.exe', width: 700, height: 450 },
  snake:    { title: 'Snake.exe',                      width: 480, height: 420 },
  notepad:  { title: 'Notepad.exe',                    width: 520, height: 400 },
};

const readTaskbarHeight = () => {
  if (typeof window === 'undefined') return 48;
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--taskbar-h');
  const n = parseInt(raw, 10);
  return Number.isFinite(n) ? n : 48;
};

const fitWindowBox = (cfg, index = 0) => {
  const tb = readTaskbarHeight();
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const pad = vw < 640 ? 4 : vw < 900 ? 8 : 12;
  const maxW = Math.max(260, vw - pad * 2);
  const maxH = Math.max(180, vh - tb - pad * 2);
  const width = Math.min(cfg.width, maxW);
  const height = Math.min(cfg.height, maxH);
  const cascade = vw < 640 ? 0 : vw < 900 ? 12 : 30;
  let x = Math.min(pad + index * cascade, Math.max(pad, vw - width - pad));
  let y = Math.min(pad + 40 + index * cascade, Math.max(pad, vh - height - tb - pad));

  // Phones: nearly full-screen app windows
  if (vw <= 640) {
    return { x: pad, y: pad, width: maxW, height: maxH };
  }
  if (vw <= 900) {
    x = Math.min(x, Math.max(pad, vw - width - pad));
    y = Math.min(y, Math.max(pad, vh - height - tb - pad));
  }
  return { x, y, width, height };
};

const RetroDesktop = () => {
  const [booting, setBooting] = useState(true);
  const [windows, setWindows] = useState([]);
  const [nextZIndex, setNextZIndex] = useState(100);
  const [wallpaper, setWallpaper] = useState(WALLPAPERS[0]);

  const openWindow = (type) => {
    const existing = windows.find(w => w.type === type);
    if (existing) { bringToFront(existing.id); return; }
    const cfg = WINDOW_CONFIG[type];
    if (!cfg) return;
    const box = fitWindowBox(cfg, windows.length);
    setWindows(prev => [...prev, {
      id: Date.now(), type,
      title: cfg.title,
      ...box,
      minimized: false, zIndex: nextZIndex,
    }]);
    setNextZIndex(z => z + 1);
  };

  const closeWindow    = (id) => setWindows(w => w.filter(x => x.id !== id));
  const minimizeWindow = (id) => setWindows(w => w.map(x => x.id === id ? { ...x, minimized: true } : x));

  const restoreWindow = (id) => {
    setWindows(w => w.map(x => x.id === id ? { ...x, minimized: false, zIndex: nextZIndex } : x));
    setNextZIndex(z => z + 1);
  };

  const bringToFront = (id) => {
    setWindows(w => w.map(x => x.id === id ? { ...x, zIndex: nextZIndex } : x));
    setNextZIndex(z => z + 1);
  };

  const updateWindowPosition = (id, x, y) =>
    setWindows(w => w.map(x2 => x2.id === id ? { ...x2, x, y } : x2));

  const refitWindows = useCallback(() => {
    setWindows(prev => prev.map((win, i) => {
      const cfg = WINDOW_CONFIG[win.type] || { width: win.width, height: win.height };
      const box = fitWindowBox(cfg, i);
      return {
        ...win,
        width: box.width,
        height: box.height,
        x: Math.min(win.x, Math.max(0, window.innerWidth - box.width - 4)),
        y: Math.min(win.y, Math.max(0, window.innerHeight - box.height - readTaskbarHeight() - 4)),
      };
    }));
  }, []);

  useEffect(() => {
    let frame = 0;
    const onResize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(refitWindows);
    };
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', onResize);
    };
  }, [refitWindows]);

  const handleTerminalCommand = (cmd) => {
    const c = cmd.toLowerCase().trim();
    if (WINDOW_CONFIG[c]) openWindow(c);
  };

  const renderContent = (type) => {
    switch (type) {
      case 'about':    return <AboutWindow />;
      case 'projects': return <ProjectsWindow />;
      case 'skills':   return <SkillsWindow />;
      case 'contact':  return <ContactWindow />;
      case 'terminal': return <Terminal onCommand={handleTerminalCommand} />;
      case 'snake':    return <SnakeGame />;
      case 'notepad':  return <Notepad />;
      default:         return null;
    }
  };

  const bgStyle = wallpaper.value
    ? { backgroundImage: `url(${wallpaper.value})`, backgroundSize: 'cover', backgroundPosition: 'center' }
    : { background: wallpaper.color };

  if (booting) return <BootSequence onComplete={() => setBooting(false)} />;

  return (
    <div className="retro-desktop-container" style={bgStyle}>
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="grain-filter">
          <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" result="noise" />
          <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
          <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" />
        </filter>
      </svg>
      <div className="crt-effect" />
      <div className="scanlines" />
      <div className="grain" />

      <Desktop
        onIconDoubleClick={openWindow}
        wallpapers={WALLPAPERS}
        currentWallpaper={wallpaper}
        onWallpaperChange={setWallpaper}
      />

      {windows.map(win => !win.minimized && (
        <Window
          key={win.id}
          id={win.id}
          title={win.title}
          x={win.x} y={win.y}
          width={win.width} height={win.height}
          zIndex={win.zIndex}
          onClose={() => closeWindow(win.id)}
          onMinimize={() => minimizeWindow(win.id)}
          onFocus={() => bringToFront(win.id)}
          onMove={(x, y) => updateWindowPosition(win.id, x, y)}
        >
          <ErrorBoundary>
            {renderContent(win.type)}
          </ErrorBoundary>
        </Window>
      ))}

      <Taskbar
        windows={windows}
        onWindowClick={restoreWindow}
        onStartClick={() => openWindow('about')}
        onOpenApp={openWindow}
      />
    </div>
  );
};

export default RetroDesktop;
