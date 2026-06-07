import React, { useState, useRef, useEffect } from 'react';
import './Window.css';

const readTaskbarHeight = () => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--taskbar-h');
  const n = parseInt(raw, 10);
  return Number.isFinite(n) ? n : 48;
};

const Window = ({ title, children, x, y, width, height, zIndex, onClose, onMinimize, onFocus, onMove }) => {
  const [position, setPosition] = useState({ x, y });
  const [maximized, setMaximized] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth <= 640
  );
  const isDragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });
  const activePointer = useRef(null);

  useEffect(() => {
    if (!maximized) setPosition({ x, y });
  }, [x, y, maximized]);

  useEffect(() => {
    const sync = () => {
      if (window.innerWidth <= 640) setMaximized(true);
    };
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  const handleTitlebarPointerDown = (e) => {
    if (e.target.closest('.window-button')) return;
    if (maximized) return;
    isDragging.current = true;
    activePointer.current = e.pointerId;
    dragOffset.current = { x: e.clientX - position.x, y: e.clientY - position.y };
    onFocus();

    const move = (ev) => {
      if (activePointer.current !== null && ev.pointerId !== activePointer.current) return;
      const tb = readTaskbarHeight();
      const newX = Math.max(0, Math.min(ev.clientX - dragOffset.current.x, window.innerWidth - width));
      const newY = Math.max(0, Math.min(ev.clientY - dragOffset.current.y, window.innerHeight - height - tb));
      setPosition({ x: newX, y: newY });
      onMove(newX, newY);
    };
    const up = () => {
      isDragging.current = false;
      activePointer.current = null;
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', up);
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up);
    document.addEventListener('pointercancel', up);
  };

  const handleMaximize = (e) => {
    e.stopPropagation();
    if (window.innerWidth <= 640) {
      setMaximized(true);
    } else {
      setMaximized(m => !m);
    }
    onFocus();
  };

  const handleTitlebarDoubleClick = (e) => {
    if (e.target.closest('.window-button')) return;
    handleMaximize(e);
  };

  const tb = typeof window !== 'undefined' ? readTaskbarHeight() : 48;
  const style = maximized
    ? { left: 0, top: 0, width: '100%', height: `calc(100% - ${tb}px)`, zIndex }
    : { left: `${position.x}px`, top: `${position.y}px`, width: `${width}px`, height: `${height}px`, zIndex };

  return (
    <div className={`window ${maximized ? 'maximized' : ''}`} style={style} onPointerDown={onFocus}>
      <div
        className="window-titlebar"
        onPointerDown={handleTitlebarPointerDown}
        onDoubleClick={handleTitlebarDoubleClick}
      >
        <span className="window-title">{title}</span>
        <div className="window-buttons">
          <button type="button" className="window-button minimize" onClick={(e) => { e.stopPropagation(); onMinimize(); }}>_</button>
          <button type="button" className="window-button maximize" onClick={handleMaximize}>{maximized ? '❐' : '□'}</button>
          <button type="button" className="window-button close" onClick={(e) => { e.stopPropagation(); onClose(); }}>×</button>
        </div>
      </div>
      <div className="window-content">
        {children}
      </div>
    </div>
  );
};

export default Window;
