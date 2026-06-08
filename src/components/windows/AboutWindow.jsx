import React, { useState } from 'react';
import {
  IconUser,
  IconComputer,
  IconGithub,
  IconLinkedIn,
  IconMail,
  IconFolder,
  IconDocument,
  IconGlobe,
} from '../icons/Win98Icons';
import './AboutWindow.css';

const TABS = [
  { id: 'me', label: 'Me' },
  { id: 'now', label: 'Now' },
  { id: 'how', label: 'How I work' },
  { id: 'elsewhere', label: 'Elsewhere' },
];

const AboutWindow = () => {
  const [tab, setTab] = useState('me');

  return (
    <div className="about-window">
      <div className="about-hero">
        <div className="about-hero-icon"><IconUser size={40} /></div>
        <div className="about-hero-text">
          <div className="about-hero-name">Kishor Arjunan</div>
          <div className="about-hero-meta">Software Engineer · araCreate India</div>
        </div>
      </div>

      <div className="about-tabs" role="tablist">
        {TABS.map(t => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            className={`about-tab ${tab === t.id ? 'active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="about-panel" role="tabpanel">
        {tab === 'me' && (
          <div className="about-panel-inner">
            <p className="about-lead">
              I build scalable web and cloud software — the kind that has to stay fast,
              clear, and maintainable when real users show up.
            </p>
            <div className="about-facts">
              <div className="about-fact">
                <span className="about-fact-k">Based in</span>
                <span className="about-fact-v">Erode, Tamil Nadu, India</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-k">Role</span>
                <span className="about-fact-v">Software Engineer @ araCreate India</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-k">Focus</span>
                <span className="about-fact-v">Scalable web &amp; cloud solutions</span>
              </div>
              <div className="about-fact">
                <span className="about-fact-k">Usually in</span>
                <span className="about-fact-v">React, Next.js, Node.js, Python, AWS / GCP</span>
              </div>
            </div>
            <p className="about-hint">
              Want the build log? Open <strong>Projects</strong>. Want the toolkit? Open{' '}
              <strong>Skills.txt</strong>.
            </p>
          </div>
        )}

        {tab === 'now' && (
          <div className="about-panel-inner">
            <div className="about-now-card about-now-card--primary">
              <div className="about-now-label">
                <IconComputer size={16} /> Working at
              </div>
              <p>
                <strong>araCreate India</strong> (araCreate Group) — Engineering services
                across product and systems work. On the clock since Aug 2025, based in Erode.
              </p>
            </div>
            <div className="about-now-card">
              <div className="about-now-label">Day to day</div>
              <p>
                Full-stack delivery, system design, and keeping architecture clean enough
                that the next change does not become a rewrite. Hands-on from APIs to UI
                when the problem needs both.
              </p>
            </div>
            <div className="about-now-card">
              <div className="about-now-label">
                <IconGlobe size={16} /> On the side
              </div>
              <p>
                Shipping tools like <strong>DNS Lens</strong> — real-time DNS propagation
                checks across global resolvers — and other experiments that scratch a real itch.
              </p>
            </div>
            <div className="about-status-pill">
              <span className="about-status-dot" />
              Open to collaboration &amp; interesting problems
            </div>
          </div>
        )}

        {tab === 'how' && (
          <div className="about-panel-inner">
            <ul className="about-principles">
              <li>
                <IconComputer size={20} />
                <div>
                  <strong>Performance with intent</strong>
                  <span>Optimize what users feel — latency, reliability, and recovery — not vanity metrics.</span>
                </div>
              </li>
              <li>
                <IconFolder size={20} />
                <div>
                  <strong>Architecture that ships</strong>
                  <span>Modular systems, clean boundaries, and patterns only when the problem earns them.</span>
                </div>
              </li>
              <li>
                <IconDocument size={20} />
                <div>
                  <strong>Full-stack ownership</strong>
                  <span>Comfortable across frontend, backend, data, and the deploy path that ties them together.</span>
                </div>
              </li>
            </ul>
            <p className="about-hint">
              Earlier stops include full-stack work at Skypler AI and cohyve — useful scars,
              not a highlight reel.
            </p>
          </div>
        )}

        {tab === 'elsewhere' && (
          <div className="about-panel-inner">
            <div className="about-links">
              <a className="about-link" href="https://linkedin.com/in/kishor-arjunan" target="_blank" rel="noopener noreferrer">
                <IconLinkedIn size={24} />
                <div>
                  <strong>LinkedIn</strong>
                  <span>linkedin.com/in/kishor-arjunan</span>
                </div>
              </a>
              <a className="about-link" href="https://github.com/moltresIn" target="_blank" rel="noopener noreferrer">
                <IconGithub size={24} />
                <div>
                  <strong>GitHub</strong>
                  <span>github.com/moltresIn</span>
                </div>
              </a>
              <a className="about-link" href="https://akishor.com/" target="_blank" rel="noopener noreferrer">
                <IconGlobe size={24} />
                <div>
                  <strong>Website</strong>
                  <span>akishor.com</span>
                </div>
              </a>
              <a className="about-link" href="mailto:akishor2001@gmail.com">
                <IconMail size={24} />
                <div>
                  <strong>Email</strong>
                  <span>akishor2001@gmail.com</span>
                </div>
              </a>
            </div>
            <p className="about-hint">
              Prefer the desktop form? Use <strong>Contact.app</strong>.
            </p>
          </div>
        )}
      </div>

      <div className="about-footer">
        <p className="about-credit">
          Thank you, Windows 98 — for the inspiration. This is an unofficial tribute, not affiliated with Microsoft.
        </p>
        <div className="status-bar">
          <span>araCreate India · Erode</span>
          <span>About.exe</span>
        </div>
      </div>
    </div>
  );
};

export default AboutWindow;
