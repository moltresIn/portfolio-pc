import React, { useState } from 'react';
import {
  IconComputer,
  IconMobile,
  IconChat,
  IconFolder,
  IconGithub,
  IconGlobe,
} from '../icons/Win98Icons';
import './ProjectsWindow.css';

/** Official docs / product sites for technology tags */
const TECH_LINKS = {
  'Next.js': 'https://nextjs.org/',
  'React': 'https://react.dev/',
  'TypeScript': 'https://www.typescriptlang.org/',
  'WebSockets': 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  'Three.js': 'https://threejs.org/',
  'Tailwind CSS': 'https://tailwindcss.com/',
  'pnpm': 'https://pnpm.io/',
  'Node.js': 'https://nodejs.org/',
  'Python': 'https://www.python.org/',
  'TensorFlow': 'https://www.tensorflow.org/',
  'Computer Vision': 'https://opencv.org/',
  'React Native': 'https://reactnative.dev/',
  'Express.js': 'https://expressjs.com/',
  'MySQL': 'https://www.mysql.com/',
  'Redis': 'https://redis.io/',
  'JWT': 'https://jwt.io/',
  'Docker': 'https://www.docker.com/',
  'Kubernetes': 'https://kubernetes.io/',
  'CI/CD': 'https://about.gitlab.com/topics/ci-cd/',
  'Socket.io': 'https://socket.io/',
  'MongoDB': 'https://www.mongodb.com/',
  'Encryption': 'https://developer.mozilla.org/en-US/docs/Web/Security',
};

const TechTag = ({ tech }) => {
  const href = TECH_LINKS[tech];
  if (!href) {
    return <span className="tech-tag">{tech}</span>;
  }
  return (
    <a
      className="tech-tag tech-tag--link"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={`Official site: ${tech}`}
    >
      {tech}
    </a>
  );
};
const PROJECTS = [
  {
    id: 1,
    name: 'DNS Lens',
    Icon: IconGlobe,
    description: 'A real-time DNS propagation checker — see how records resolve across global public resolvers, streamed live as results come in.',
    tech: ['Next.js', 'React', 'TypeScript', 'WebSockets', 'Three.js', 'Tailwind CSS', 'pnpm'],
    features: [
      'Live WebSocket streaming of resolver results',
      'Bulk domain checks (up to 20) and single-domain mode',
      'A, AAAA, CNAME, MX, NS, and TXT record types',
      '8 global resolvers (Cloudflare, Google, Quad9, and more)',
      'Interactive 3D globe of resolver locations and status',
      'Propagation timeline with live chart and JSON export',
      'In-memory caching, rate limiting, and configurable retries',
    ],
    status: 'Completed',
    github: 'https://github.com/moltresIn/dns-checker',
    live: null,
  },
  {
    id: 2,
    name: 'AI People Detection System',
    Icon: IconComputer,
    description: 'An AI-driven real-time people detection system with live analytics dashboard',
    tech: ['React', 'Node.js', 'Python', 'TensorFlow', 'WebSockets', 'Computer Vision'],
    features: [
      'Real-time video processing and detection',
      'Live analytics dashboard with React frontend',
      'Optimized backend for high-performance inference',
      'WebSocket integration for instant updates',
      'Scalable architecture for multiple camera feeds'
    ],
    status: 'Completed',
    github: 'https://github.com/moltresIn',
    live: null,
  },
  {
    id: 3,
    name: 'Social Media Platform',
    Icon: IconMobile,
    description: 'A full-featured social media platform supporting 5,000+ active users',
    tech: ['React Native', 'Node.js', 'Express.js', 'MySQL', 'Redis', 'JWT'],
    features: [
      'Cross-platform mobile app (iOS & Android)',
      'API response time improved by ~40%',
      'Secure authentication and authorization',
      'Real-time notifications and updates',
      'Scalable database architecture',
      'Image upload and processing pipeline'
    ],
    status: 'Completed',
    github: 'https://github.com/moltresIn',
    live: null,
  },
  {
    id: 4,
    name: 'Real-Time Messaging System',
    Icon: IconChat,
    description: 'Secure real-time messaging platform with end-to-end encryption',
    tech: ['Node.js', 'Socket.io', 'MongoDB', 'Redis', 'JWT', 'Encryption'],
    features: [
      'Real-time bidirectional communication',
      'Message encryption and secure authentication',
      'Typing indicators and read receipts',
      'File sharing capabilities',
      'Scalable message queue system',
      'Production-ready deployment'
    ],
    status: 'Completed',
    github: 'https://github.com/moltresIn',
    live: null,
  }
];

const ProjectsWindow = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="projects-window">
      <div className="projects-sidebar">
        <div className="sidebar-title">MY PROJECTS</div>
        {PROJECTS.map(project => (
          <div
            key={project.id}
            className={`project-item ${selectedProject?.id === project.id ? 'selected' : ''}`}
            onClick={() => setSelectedProject(project)}
          >
            <span className="project-icon"><project.Icon size={18} /></span>
            <span className="project-name">{project.name}</span>
          </div>
        ))}
      </div>

      <div className="projects-content">
        {selectedProject ? (
          <div className="project-details">
            <div className="project-header">
              <span className="project-icon-large"><selectedProject.Icon size={36} /></span>
              <div>
                <h2>{selectedProject.name}</h2>
                <span className={`status-badge ${selectedProject.status.toLowerCase().replace(' ', '-')}`}>
                  {selectedProject.status}
                </span>
              </div>
            </div>

            <div className="project-section">
              <h3>Description</h3>
              <p>{selectedProject.description}</p>
            </div>

            <div className="project-section">
              <h3>Technologies</h3>
              <div className="tech-tags">
                {selectedProject.tech.map((tech) => (
                  <TechTag key={tech} tech={tech} />
                ))}
              </div>
            </div>

            <div className="project-section">
              <h3>Key Features</h3>
              <ul className="features-list">
                {selectedProject.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-links">
              {selectedProject.github && (
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="project-link github-link">
                  <IconGithub size={14} /> View on GitHub
                </a>
              )}
              {selectedProject.live && (
                <a href={selectedProject.live} target="_blank" rel="noopener noreferrer" className="project-link live-link">
                  <IconGlobe size={14} /> Live Demo
                </a>
              )}
            </div>
          </div>
        ) : (
          <div className="project-placeholder">
            <div className="placeholder-icon"><IconFolder size={48} /></div>
            <p>Select a project from the list to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsWindow;
