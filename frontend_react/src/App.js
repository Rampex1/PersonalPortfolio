import React, { useEffect, useState } from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiMail, FiFileText } from 'react-icons/fi';

import resume from './assets/resume.pdf';
import arucoPaperImg from './assets/aruco-paper.png';
import stripeLogo from './assets/logos/stripe.png';
import awsLogo from './assets/logos/aws.png';
import streamingfastLogo from './assets/logos/streamingfast.png';
import nrcLogo from './assets/logos/nrc.jpg';
import mcgillLogo from './assets/logos/mcgill.svg';
import './App.scss';

const SECTIONS = ['about', 'experience', 'projects', 'publications'];

const ABOUT =
  'Making code run isn’t the only thing I’m good at - I can also run a half marathon under 1h20. Whether it’s spending my days out on the trail or my nights in front of a computer, there’s one thing I’m sure of: I am on the right track.';

const PERSONAL_BESTS = [
  ['1500m', '4:22'],
  ['5K', '16:34'],
  ['10K', '37:14'],
  ['Half marathon', '1:19:29'],
];

// Experience mirrors the resume (src/assets/resume.pdf), newest first. Update both together.
const EXPERIENCE = [
  {
    org: 'Stripe',
    logo: stripeLogo,
    role: 'Incoming Software Engineer Intern',
    dates: 'Jan – May 2027',
    bullets: [],
    tags: [],
  },
  {
    org: 'Amazon Web Services',
    logo: awsLogo,
    role: 'Software Development Engineer Intern',
    dates: 'May – Aug 2026',
    bullets: [
      'Owned a custom endpoint feature for IAM Identity Center, replacing system URLs with customer-owned domains',
      'Shipped 6 backend APIs integrating CloudFront and Route53, supporting up to 200,000 tenants per shared distribution',
      'Implemented latency-based failover with automated health checks, reducing regional outage recovery time to ~90s',
      "Engineered an async Step Function poller to track CloudFront's ~5 min edge propagation status with timeout",
    ],
    tags: ['IAM Identity Center', 'CloudFront', 'Route 53', 'Step Functions'],
  },
  {
    org: 'StreamingFast',
    logo: streamingfastLogo,
    role: 'Software Engineer Intern',
    dates: 'May – Aug 2025',
    bullets: [
      'Contributed to protocol infrastructure using Go, improving data streaming speed in distributed systems',
      'Optimized firehose tracing of transactions using concurrency, reducing real-time streaming latency by 40%',
      'Led migration of critical data pipelines from P2P architecture to gRPC, increasing syncing speed by 350%',
      'Reduced I/O latency by executing operations in RAM disk, increasing data throughput from 5MB/s to 200MB/s',
    ],
    tags: ['Go', 'gRPC', 'Distributed systems'],
  },
  {
    org: 'National Research Council',
    logo: nrcLogo,
    role: 'Research Assistant Intern',
    dates: 'May – Aug 2024',
    bullets: [
      'Developed computer vision systems for medical devices with a 0.05 mm error margin, improving surgical safety',
      'Automated performance testing infrastructure with Python and OpenCV, enabling 4x faster deployment cycles',
      'Implemented 3D object tracking functionality on Raspberry Pi, reducing hardware cost by $200 per unit',
    ],
    tags: ['Python', 'OpenCV', 'Raspberry Pi'],
  },
  {
    org: 'McGill University',
    logo: mcgillLogo,
    role: 'Bachelor of Software Engineering Co-op',
    dates: '2023 – Aug 2027',
    bullets: [],
    tags: [],
  },
];

// Projects live on the workspace dashboard; this section is the way in.
const PROJECTS_URL = 'https://rampex1.github.io/workspace/';

// A neon drawing of the dashboard: a window of project cards, each with its icon, text and activity bars.
const CARDS = [
  { x: 10, color: '#00e5ff', bars: [4, 9, 6, 14, 10] },
  { x: 58, color: '#b178ff', bars: [8, 5, 12, 7, 15] },
  { x: 106, color: '#ff2bd6', bars: [12, 6, 9, 4, 11] },
];

const DashboardArt = () => (
  <svg className="projects-link-art" viewBox="0 0 156 100" aria-hidden="true">
    <defs>
      <linearGradient id="led-edge" x1="0" x2="1">
        <stop offset="0" stopColor="#ff2e4d" /><stop offset=".2" stopColor="#ff8a00" /><stop offset=".4" stopColor="#ffe600" />
        <stop offset=".55" stopColor="#39ff88" /><stop offset=".7" stopColor="#00e5ff" /><stop offset=".85" stopColor="#6a5cff" /><stop offset="1" stopColor="#ff2bd6" />
      </linearGradient>
      <filter id="led-glow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.6" result="blur" />
        <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
      </filter>
    </defs>
    <rect x="1" y="1" width="154" height="98" rx="10" fill="#08080c" stroke="url(#led-edge)" strokeWidth="2" filter="url(#led-glow)" />
    <circle cx="10" cy="10" r="2" fill="#ff5f57" /><circle cx="17" cy="10" r="2" fill="#febc2e" /><circle cx="24" cy="10" r="2" fill="#28c840" />
    {CARDS.map(({ x, color, bars }) => (
      <g key={x}>
        <rect x={x} y="22" width="40" height="66" rx="6" fill="#0b0b12" stroke={color} strokeWidth="1.5" filter="url(#led-glow)" />
        <rect x={x + 6} y="28" width="9" height="9" rx="2.5" fill={color} />
        <rect x={x + 18} y="29" width="16" height="3" rx="1.5" fill="#c8cbe0" />
        <rect x={x + 18} y="34" width="10" height="2.5" rx="1.25" fill="#4a4a5e" />
        <rect x={x + 6} y="43" width="28" height="2.5" rx="1.25" fill="#4a4a5e" />
        <rect x={x + 6} y="48" width="20" height="2.5" rx="1.25" fill="#4a4a5e" />
        {bars.map((h, i) => (
          <rect key={i} x={x + 6 + i * 6} y={82 - h} width="4" height={h} rx="1" fill={color} opacity={0.45 + h / 30} />
        ))}
      </g>
    ))}
  </svg>
);

const ProjectsLink = () => (
  <a className="projects-link" href={PROJECTS_URL} target="_blank" rel="noreferrer">
    <DashboardArt />
    <span className="projects-link-text">
      <span className="projects-link-live"><i /> Live</span>
      <strong>See everything I’m building <FiArrowUpRight aria-hidden="true" /></strong>
      <span>Every project in one place, updated from my machine every few minutes: what each one is, how active it is and what I’m working on right now.</span>
    </span>
  </a>
);

const PUBLICATIONS = [
  {
    title: 'Determining the 3D Spatial Arrangement of ArUco Markers Using a Multi-Camera Tracking System',
    authors: ['David Zhou', 'Andras Lasso', 'Keiran Barr', 'Tamas Ungi', 'Gabor Fichtinger', 'Thomas Vaughan'],
    venue: 'National Research Council Canada and Queen\u2019s University · Aug 2024',
    description:
      'Multi-camera OpenCV system that maps hand-placed ArUco marker constellations for surgical tracking, with RMSE under 0.03 mm in simulation and repeatability within 1 mm on physical boards.',
    href: 'https://drive.google.com/file/d/1Ng8jDJ9zJ4P-GBBEIPn6u7euVDYeIN4f/view',
    img: arucoPaperImg,
  },
];

// Bold the measured results so a skim lands on them.
const NUM = /(?<![\w.])(~?\$?\d[\d,]*(?:\.\d+)?(?:%|x|\s?MB\/s|\s?mm|\s?min|s)?)(?!\w)/g;
const emphasize = (text) =>
  text.split(NUM).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));

const LINKS = [
  { href: 'https://github.com/Rampex1', label: 'GitHub', Icon: FiGithub },
  { href: 'https://www.linkedin.com/in/david-zhou1/', label: 'LinkedIn', Icon: FiLinkedin },
  { href: 'mailto:david.zhou.0110@gmail.com', label: 'Email', Icon: FiMail },
];

const useActiveSection = () => {
  const [active, setActive] = useState(SECTIONS[0]);
  useEffect(() => {
    // Active = last section whose top has passed 40% of the viewport (the last one at page bottom).
    const onScroll = () => {
      const line = window.innerHeight * 0.4;
      const passed = SECTIONS.filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= line);
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActive(atBottom ? SECTIONS[SECTIONS.length - 1] : passed[passed.length - 1] || SECTIONS[0]);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return active;
};

const Experience = () => (
  <ol className="exp">
    {EXPERIENCE.map(({ org, logo, role, dates, bullets, tags }) => {
      return (
        <li className="exp-item" key={org}>
          <div className="exp-meta">
            <img className="exp-logo" src={logo} alt="" width="40" height="40" />
            <p className="exp-dates">{dates}</p>
          </div>
          <div>
            <h3>
              {role} <span className="at">·</span> {org}
            </h3>
            {bullets.length > 0 && (
              <ul className="bullets">
                {bullets.map((b) => (
                  <li key={b}>{emphasize(b)}</li>
                ))}
              </ul>
            )}
            {tags.length > 0 && (
              <ul className="tags" aria-label="Technologies">
                {tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      );
    })}
  </ol>
);

const Publications = () => (
  <ul className="projects">
    {PUBLICATIONS.map((p) => (
      <li className="project" key={p.title}>
        <img src={p.img} alt="" loading="lazy" width="120" height="80" />
        <div>
          <h3>
            <a href={p.href} target="_blank" rel="noreferrer">
              {p.title} <FiArrowUpRight aria-hidden="true" />
            </a>
          </h3>
          <p className="pub-authors">
            {p.authors.map((a, i) => (
              <React.Fragment key={a}>
                {i > 0 && ', '}
                {a === 'David Zhou' ? <strong>{a}</strong> : a}
              </React.Fragment>
            ))}
          </p>
          <p className="pub-venue">{p.venue}</p>
          <p>{emphasize(p.description)}</p>
        </div>
      </li>
    ))}
  </ul>
);

const App = () => {
  const active = useActiveSection();

  return (
    <div className="layout">
      <a className="skip" href="#content">Skip to content</a>

      <header className="side">
        <div>
          <h1>David Zhou</h1>
          <p className="role">Software Engineer</p>
          <p className="pitch">
            I build backend systems that move data fast and keep running when things break.
          </p>
          <nav aria-label="Sections">
            <ul>
              {SECTIONS.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className={active === id ? 'active' : ''} aria-current={active === id ? 'true' : undefined}>
                    {id}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <ul className="links">
          <li>
            <a className="resume" href={resume} target="_blank" rel="noreferrer">
              <FiFileText aria-hidden="true" /> Resume
            </a>
          </li>
          {LINKS.map(({ href, label, Icon }) => (
            <li key={label}>
              <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" aria-label={label}>
                <Icon aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </header>

      <main id="content">
        <section id="about" aria-label="About">
          <h2>About</h2>
          <p>{ABOUT}</p>
          <dl className="pbs" aria-label="Personal bests">
            {PERSONAL_BESTS.map(([distance, time]) => (
              <div key={distance}>
                <dt>{distance}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="experience" aria-label="Experience">
          <h2>Experience</h2>
          <Experience />
          <a className="arrow-link" href={resume} target="_blank" rel="noreferrer">
            View full resume <FiArrowUpRight aria-hidden="true" />
          </a>
        </section>

        <section id="projects" aria-label="Projects">
          <h2>Projects</h2>
          <ProjectsLink />
          <a className="arrow-link" href="https://github.com/Rampex1?tab=repositories" target="_blank" rel="noreferrer">
            All projects on GitHub <FiArrowUpRight aria-hidden="true" />
          </a>
        </section>

        <section id="publications" aria-label="Publications">
          <h2>Publications</h2>
          <Publications />
        </section>
      </main>
    </div>
  );
};

export default App;
