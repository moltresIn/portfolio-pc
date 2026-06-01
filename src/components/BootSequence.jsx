import React, { useState, useEffect, useRef } from 'react';
import './BootSequence.css';

const PRE_MEMORY = [
  'Award Modular BIOS v6.00PG, An Energy Star Ally',
  'Copyright (C) 1984-98, Award Software, Inc.',
  '',
  'KISHOR-ARJUNAN VER2.1',
  'Main Processor : Pentium(R) III 450 MHz',
  'Memory Testing : ',
];

const POST_MEMORY = [
  '',
  'Primary Master  : WDC WD500AA-00  500MB',
  'Primary Slave   : None',
  'Secondary Master: CD-ROM 48X',
  'Secondary Slave : None',
  '',
  'Detecting HDD Primary Master  ... OK',
  'Detecting HDD Primary Slave   ... None',
  'Detecting HDD Secondary Master... OK',
  'Detecting HDD Secondary Slave ... None',
  '',
  'Press DEL to enter SETUP',
  '08/03/2026-i440BX-2A69KA1BC-00',
];

const MEMORY_TARGET_KB = 65536;

const BootSequence = ({ onComplete }) => {
  const [stage, setStage] = useState(0); // 0=bios, 1=starting, 2=splash
  const [preCount, setPreCount] = useState(0);
  const [memoryKb, setMemoryKb] = useState(0);
  const [memoryDone, setMemoryDone] = useState(false);
  const [postCount, setPostCount] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  // Print pre-memory BIOS lines
  useEffect(() => {
    if (stage !== 0) return;
    if (preCount >= PRE_MEMORY.length) return;
    const t = setTimeout(() => setPreCount(c => c + 1), 90);
    return () => clearTimeout(t);
  }, [stage, preCount]);

  // Animate memory counter
  useEffect(() => {
    if (stage !== 0 || preCount < PRE_MEMORY.length || memoryDone) return;
    const interval = setInterval(() => {
      setMemoryKb(prev => {
        const next = prev + 2048;
        if (next >= MEMORY_TARGET_KB) {
          clearInterval(interval);
          setMemoryDone(true);
          return MEMORY_TARGET_KB;
        }
        return next;
      });
    }, 40);
    return () => clearInterval(interval);
  }, [stage, preCount, memoryDone]);

  // Print remaining POST lines
  useEffect(() => {
    if (stage !== 0 || !memoryDone) return;
    if (postCount >= POST_MEMORY.length) {
      const t = setTimeout(() => setStage(1), 700);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPostCount(c => c + 1), 70);
    return () => clearTimeout(t);
  }, [stage, memoryDone, postCount]);

  // Brief "Starting Windows 98..."
  useEffect(() => {
    if (stage !== 1) return;
    const t = setTimeout(() => setStage(2), 1200);
    return () => clearTimeout(t);
  }, [stage]);

  // Splash, then hand off to desktop
  useEffect(() => {
    if (stage !== 2) return;
    const t = setTimeout(() => onCompleteRef.current?.(), 3800);
    return () => clearTimeout(t);
  }, [stage]);

  const memoryLabel = memoryDone
    ? `${MEMORY_TARGET_KB}K OK`
    : memoryKb > 0
      ? `${String(memoryKb).padStart(5, ' ')}K`
      : '';

  if (stage === 1) {
    return (
      <div className="boot-sequence boot-starting">
        <div className="starting-text">Starting Windows 98...</div>
      </div>
    );
  }

  if (stage === 2) {
    return (
      <div className="boot-sequence boot-splash">
        <div className="splash-sky">
          <div className="splash-clouds" aria-hidden="true" />
          <div className="splash-center">
            <div className="win-flag" aria-hidden="true">
              <svg viewBox="0 0 88 88" className="win-flag-svg">
                <defs>
                  <filter id="flag-glow" x="-40%" y="-40%" width="180%" height="180%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <g filter="url(#flag-glow)" transform="rotate(-12 44 44)">
                  <path fill="#f14321" d="M6 18 L40 14 L40 42 L6 44 Z" />
                  <path fill="#05a6f1" d="M44 13 L82 8 L82 40 L44 42 Z" />
                  <path fill="#80c10a" d="M6 48 L40 46 L40 74 L6 70 Z" />
                  <path fill="#fcb712" d="M44 46 L82 44 L82 78 L44 74 Z" />
                </g>
              </svg>
            </div>
            <div className="splash-wordmark">
              <div className="splash-microsoft">Microsoft</div>
              <div className="splash-windows98">Windows 98</div>
            </div>
          </div>
          <div className="splash-progress" aria-hidden="true">
            <div className="splash-progress-track">
              <div className="splash-progress-wave" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  const preLines = PRE_MEMORY.slice(0, preCount);
  const postLines = POST_MEMORY.slice(0, postCount);
  const stillTyping = !(memoryDone && postCount >= POST_MEMORY.length);

  return (
    <div className="boot-sequence boot-bios">
      <div className="bios-text">
        {preLines.map((line, i) => {
          const isMemoryLine = i === PRE_MEMORY.length - 1;
          return (
            <div key={`pre-${i}`} className="bios-line">
              {isMemoryLine ? (
                <>
                  {line}
                  <span className="bios-memory">{memoryLabel}</span>
                </>
              ) : (
                line || '\u00A0'
              )}
            </div>
          );
        })}
        {postLines.map((line, i) => (
          <div key={`post-${i}`} className="bios-line">
            {line || '\u00A0'}
          </div>
        ))}
        {stillTyping && <span className="bios-cursor">_</span>}
      </div>
    </div>
  );
};

export default BootSequence;
