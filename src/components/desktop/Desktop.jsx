import React, { useState, useEffect, useRef } from 'react';
import DesktopIcon from './DesktopIcon';
import {
  IconUser,
  IconFolder,
  IconDocument,
  IconMail,
  IconMsDos,
  IconSnake,
  IconNotepad,
  IconWallpaper,
  IconCheck,
  IconChevronRight,
} from '../icons/Win98Icons';
import './Desktop.css';

const Desktop = ({ onIconDoubleClick, wallpapers, currentWallpaper, onWallpaperChange }) => {
  const icons = [
    { id: 'about',    label: 'About.exe',  icon: <IconUser size={32} />,    type: 'about',    menuIcon: <IconUser size={16} /> },
    { id: 'projects', label: 'Projects',   icon: <IconFolder size={32} />,  type: 'projects', menuIcon: <IconFolder size={16} /> },
    { id: 'skills',   label: 'Skills.txt', icon: <IconDocument size={32} />, type: 'skills',  menuIcon: <IconDocument size={16} /> },
    { id: 'contact',  label: 'Contact.app',icon: <IconMail size={32} />,    type: 'contact',  menuIcon: <IconMail size={16} /> },
    { id: 'terminal', label: 'MS-DOS Prompt', icon: <IconMsDos size={32} />, type: 'terminal', menuIcon: <IconMsDos size={16} /> },
    { id: 'snake',    label: 'Snake.exe',  icon: <IconSnake size={32} />,   type: 'snake',    menuIcon: <IconSnake size={16} /> },
    { id: 'notepad',  label: 'Notepad',    icon: <IconNotepad size={32} />, type: 'notepad',  menuIcon: <IconNotepad size={16} /> },
  ];

  const [contextMenu, setContextMenu] = useState(null);
  const [wallpaperMenu, setWallpaperMenu] = useState(false);
  const menuRef = useRef(null);

  const handleContextMenu = (e) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
    setWallpaperMenu(false);
  };

  const handleMenuClick = (action) => {
    onIconDoubleClick(action);
    setContextMenu(null);
  };

  useEffect(() => {
    const close = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setContextMenu(null);
        setWallpaperMenu(false);
      }
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  const byType = (type) => icons.find(i => i.type === type);

  return (
    <div className="desktop" onContextMenu={handleContextMenu}>
      <div className="desktop-icons">
        {icons.map((icon) => (
          <DesktopIcon
            key={icon.id}
            label={icon.label}
            icon={icon.icon}
            onDoubleClick={() => onIconDoubleClick(icon.type)}
          />
        ))}
      </div>

      {contextMenu && (
        <ul ref={menuRef} className="context-menu" style={{ top: contextMenu.y, left: contextMenu.x }}>
          <li className="context-menu-item" onClick={() => handleMenuClick('terminal')}>
            <span className="context-menu-icon">{byType('terminal').menuIcon}</span> MS-DOS Prompt
          </li>
          <li className="context-menu-item" onClick={() => handleMenuClick('notepad')}>
            <span className="context-menu-icon">{byType('notepad').menuIcon}</span> Notepad
          </li>
          <li className="context-menu-item" onClick={() => handleMenuClick('snake')}>
            <span className="context-menu-icon">{byType('snake').menuIcon}</span> Snake
          </li>
          <li className="context-menu-separator" />
          <li className="context-menu-item" onClick={() => handleMenuClick('about')}>
            <span className="context-menu-icon">{byType('about').menuIcon}</span> About Me
          </li>
          <li className="context-menu-item" onClick={() => handleMenuClick('projects')}>
            <span className="context-menu-icon">{byType('projects').menuIcon}</span> Projects
          </li>
          <li className="context-menu-separator" />
          <li
            className="context-menu-item context-menu-item--arrow"
            onMouseEnter={() => setWallpaperMenu(true)}
            onMouseLeave={() => setWallpaperMenu(false)}
          >
            <span className="context-menu-icon"><IconWallpaper size={16} /></span>
            <span className="context-menu-label">Wallpaper</span>
            <span className="context-menu-chevron"><IconChevronRight size={10} /></span>
            {wallpaperMenu && (
              <ul className="context-submenu">
                {wallpapers.map((wp, i) => (
                  <li
                    key={i}
                    className={`context-menu-item ${currentWallpaper.label === wp.label ? 'active' : ''}`}
                    onClick={(e) => { e.stopPropagation(); onWallpaperChange(wp); setContextMenu(null); }}
                  >
                    <span className="context-menu-icon">
                      {currentWallpaper.label === wp.label ? <IconCheck size={12} /> : null}
                    </span>
                    {wp.label}
                  </li>
                ))}
              </ul>
            )}
          </li>
        </ul>
      )}
    </div>
  );
};

export default Desktop;
