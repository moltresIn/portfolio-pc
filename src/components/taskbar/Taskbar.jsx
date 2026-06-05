import React, { useState, useEffect, useRef } from 'react';
import {
  IconUser,
  IconFolder,
  IconDocument,
  IconMail,
  IconMsDos,
  IconSnake,
  IconNotepad,
  IconShutdown,
  IconSpeaker,
  IconNetwork,
  IconComputer,
  IconChevronLeft,
  IconChevronRight,
} from '../icons/Win98Icons';
import './Taskbar.css';

const audioCtx = () => new (window.AudioContext || window.webkitAudioContext)();

const playTone = (freq1, freq2, duration, gainLevel) => {
  try {
    const ctx = audioCtx();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq1, ctx.currentTime);
    if (freq2 !== freq1) osc.frequency.linearRampToValueAtTime(freq2, ctx.currentTime + duration * 0.7);
    gain.gain.setValueAtTime(gainLevel, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
    osc.onended = () => ctx.close();
  } catch (_) {}
};

const playVolumeSound = (volume, prevVolume) => {
  if (volume === 0)            playTone(180, 180, 0.08, 0.15);
  else if (volume > prevVolume) playTone(520, 780, 0.18, volume * 0.003);
  else                          playTone(780, 420, 0.18, volume * 0.003);
};

const playNetworkSound = () => playTone(880, 1100, 0.12, 0.08);

const getVolumeLevel = (v) => (v === 0 ? 0 : v < 34 ? 1 : v < 67 ? 2 : 3);

const DAYS   = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];

const buildCalendar = (year, month) => {
  const first = new Date(year, month, 1).getDay();
  const days  = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first; i++) cells.push(null);
  for (let d = 1; d <= days; d++) cells.push(d);
  return cells;
};

const Taskbar = ({ windows, onWindowClick, onStartClick, onOpenApp }) => {
  const [time, setTime]               = useState(new Date());
  const [startMenuOpen, setStartMenuOpen] = useState(false);
  const [volume, setVolume]           = useState(80);
  const [showVolume, setShowVolume]   = useState(false);
  const [showNetwork, setShowNetwork] = useState(false);
  const [showClock, setShowClock]     = useState(false);
  const [calDate, setCalDate]         = useState({ year: new Date().getFullYear(), month: new Date().getMonth() });

  const prevVolumeRef = useRef(80);
  const volumeRef     = useRef(null);
  const networkRef    = useRef(null);
  const clockRef      = useRef(null);
  const startRef      = useRef(null);

  useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (volumeRef.current  && !volumeRef.current.contains(e.target))  setShowVolume(false);
      if (networkRef.current && !networkRef.current.contains(e.target)) setShowNetwork(false);
      if (clockRef.current   && !clockRef.current.contains(e.target))   setShowClock(false);
      if (startRef.current   && !startRef.current.contains(e.target))   setStartMenuOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleVolumeChange = (val) => {
    const prev = prevVolumeRef.current;
    prevVolumeRef.current = val;
    setVolume(val);
    playVolumeSound(val, prev);
  };

  const handleScroll = (e) => {
    e.preventDefault();
    const next = Math.min(100, Math.max(0, volume + (e.deltaY < 0 ? 5 : -5)));
    if (next !== volume) handleVolumeChange(next);
  };

  const handleMuteToggle = () => {
    if (volume > 0) { prevVolumeRef.current = volume; handleVolumeChange(0); }
    else handleVolumeChange(prevVolumeRef.current || 80);
  };

  const handleNetworkClick = () => {
    playNetworkSound();
    setShowNetwork(v => !v);
  };

  const prevMonth = () => setCalDate(({ year, month }) =>
    month === 0 ? { year: year - 1, month: 11 } : { year, month: month - 1 });
  const nextMonth = () => setCalDate(({ year, month }) =>
    month === 11 ? { year: year + 1, month: 0 } : { year, month: month + 1 });

  const formatTime = (d) => d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  const formatDate = (d) => d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  const today    = new Date();
  const cells    = buildCalendar(calDate.year, calDate.month);
  const isToday  = (d) => d === today.getDate() && calDate.month === today.getMonth() && calDate.year === today.getFullYear();

  return (
    <div className="taskbar">
      {/* ── Start ── */}
      <div className="start-menu-container" ref={startRef}>
        <button
          className={`start-button ${startMenuOpen ? 'open' : ''}`}
          onClick={() => setStartMenuOpen(s => !s)}
        >
          <span className="start-logo" aria-hidden="true">
            <svg viewBox="0 0 16 16" className="start-flag">
              <rect x="1" y="1" width="6.5" height="6.5" fill="#f14321" />
              <rect x="8.5" y="1" width="6.5" height="6.5" fill="#05a6f1" />
              <rect x="1" y="8.5" width="6.5" height="6.5" fill="#80c10a" />
              <rect x="8.5" y="8.5" width="6.5" height="6.5" fill="#fcb712" />
            </svg>
          </span>
          <span className="start-label">Start</span>
        </button>

        {startMenuOpen && (
          <div className="start-menu">
            <div className="start-menu-sidebar" aria-hidden="true">
              <span className="start-menu-brand">Windows 98</span>
            </div>
            <div className="start-menu-items">
              <div
                className="start-menu-item"
                onClick={() => { onStartClick(); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconUser size={24} /></span>
                <span><u>A</u>bout Me</span>
              </div>
              <div
                className="start-menu-item"
                onClick={() => { onOpenApp('projects'); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconFolder size={24} /></span>
                <span><u>P</u>rojects</span>
              </div>
              <div
                className="start-menu-item"
                onClick={() => { onOpenApp('skills'); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconDocument size={24} /></span>
                <span><u>S</u>kills</span>
              </div>
              <div
                className="start-menu-item"
                onClick={() => { onOpenApp('contact'); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconMail size={24} /></span>
                <span><u>C</u>ontact</span>
              </div>
              <div className="start-menu-separator" />
              <div
                className="start-menu-item"
                onClick={() => { onOpenApp('terminal'); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconMsDos size={24} /></span>
                <span><u>M</u>S-DOS Prompt</span>
              </div>
              <div
                className="start-menu-item"
                onClick={() => { onOpenApp('notepad'); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconNotepad size={24} /></span>
                <span><u>N</u>otepad</span>
              </div>
              <div
                className="start-menu-item"
                onClick={() => { onOpenApp('snake'); setStartMenuOpen(false); }}
              >
                <span className="start-menu-icon"><IconSnake size={24} /></span>
                <span>Sna<u>k</u>e</span>
              </div>
              <div className="start-menu-separator" />
              <div className="start-menu-credit" title="Unofficial tribute">
                Thanks, Windows 98 — for the inspiration
              </div>
              <div
                className="start-menu-item"
                onClick={() => setStartMenuOpen(false)}
              >
                <span className="start-menu-icon"><IconShutdown size={24} /></span>
                <span>Sh<u>u</u>t Down...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ── Open windows ── */}
      <div className="taskbar-windows">
        {windows.map(win => (
          <button
            key={win.id}
            className={`taskbar-window ${win.minimized ? '' : 'active'}`}
            onClick={() => onWindowClick(win.id)}
          >
            {win.title}
          </button>
        ))}
      </div>

      {/* ── System tray ── */}
      <div className="system-tray">
        <div className="tray-icons">

          {/* Volume */}
          <div className="volume-container" ref={volumeRef} onWheel={handleScroll}>
            <span className="tray-icon" title={`Volume: ${volume}%`} onClick={() => setShowVolume(v => !v)}>
              <IconSpeaker
                size={16}
                muted={volume === 0}
                level={getVolumeLevel(volume)}
              />
            </span>
            {showVolume && (
              <div className="volume-popup">
                <div className="volume-caption">Volume</div>
                <div className="volume-body">
                  <div className="volume-label">{volume}</div>
                  <div className="volume-slider-wrap">
                    <input
                      type="range" min="0" max="100" value={volume}
                      onChange={(e) => handleVolumeChange(Number(e.target.value))}
                      className="volume-slider"
                      orient="vertical"
                      aria-label="Volume"
                    />
                  </div>
                  <label className="volume-mute">
                    <input
                      type="checkbox"
                      checked={volume === 0}
                      onChange={handleMuteToggle}
                    />
                    Mute
                  </label>
                </div>
              </div>
            )}
          </div>

          {/* Network */}
          <div className="tray-popup-container" ref={networkRef}>
            <span className="tray-icon" title="Network" onClick={handleNetworkClick}>
              <IconNetwork size={16} />
            </span>
            {showNetwork && (
              <div className="tray-popup network-popup">
                <div className="network-caption">Local Area Connection</div>
                <div className="network-body">
                  <div className="network-status-line">
                    <span className="network-status-icon" aria-hidden="true">
                      <IconComputer size={32} />
                    </span>
                    <div>
                      <div className="network-status-title">Status</div>
                      <div className="network-status-value">Connected</div>
                    </div>
                  </div>

                  <div className="network-details">
                    <div className="network-row">
                      <span>Connection</span>
                      <span className="network-value">Ethernet</span>
                    </div>
                    <div className="network-row">
                      <span>SSID</span>
                      <span className="network-value">akishor.com</span>
                    </div>
                    <div className="network-row">
                      <span>Speed</span>
                      <span className="network-value">100.0 Mbps</span>
                    </div>
                    <div className="network-row">
                      <span>Signal</span>
                      <span className="network-value">Excellent</span>
                    </div>
                    <div className="network-row">
                      <span>Duration</span>
                      <span className="network-value">00:42:17</span>
                    </div>
                    <div className="network-row">
                      <span>Sent</span>
                      <span className="network-value">12,480 KB</span>
                    </div>
                    <div className="network-row">
                      <span>Received</span>
                      <span className="network-value">84,192 KB</span>
                    </div>
                  </div>

                  <div className="network-actions">
                    <button type="button" className="win98-btn" onClick={() => setShowNetwork(false)}>
                      Disconnect
                    </button>
                    <button type="button" className="win98-btn" onClick={() => setShowNetwork(false)}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Clock → Calendar */}
        <div className="clock-container" ref={clockRef}>
          <div className="clock" onClick={() => setShowClock(v => !v)} title="Click for calendar">
            <div>{formatTime(time)}</div>
            <div className="clock-date">{today.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
          </div>

          {showClock && (
            <div className="tray-popup calendar-popup">
              <div className="calendar-caption">Date/Time Properties</div>
              <div className="calendar-today">{formatDate(today)}</div>
              <div className="calendar-time">
                {time.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true })}
              </div>

              <div className="calendar-panel">
                <div className="calendar-nav">
                  <button type="button" className="cal-nav-btn" onClick={prevMonth} aria-label="Previous month">
                    <IconChevronLeft size={10} />
                  </button>
                  <span className="cal-month-label">{MONTHS[calDate.month]} {calDate.year}</span>
                  <button type="button" className="cal-nav-btn" onClick={nextMonth} aria-label="Next month">
                    <IconChevronRight size={10} />
                  </button>
                </div>

                <div className="calendar-grid">
                  {DAYS.map((d, i) => (
                    <div key={`h-${i}`} className="cal-day-header">{d}</div>
                  ))}
                  {cells.map((d, i) => (
                    <div
                      key={i}
                      className={`cal-cell ${d === null ? 'empty' : ''} ${d && isToday(d) ? 'today' : ''}`}
                    >
                      {d}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Taskbar;
