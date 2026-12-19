import { NavLink } from 'react-router-dom';
import {
  AiOutlineFolder,
  AiOutlineHome,
  AiOutlinePicture,
  AiOutlineTrophy,
} from 'react-icons/ai';
import './Layout.css';

const items = [
  { path: '/', label: 'Home', icon: AiOutlineHome },
  { path: '/software-projects', label: 'Software Projects', icon: AiOutlineFolder },
  {
    path: '/community-clubs-societies',
    label: 'Community Service, Clubs & Societies',
    icon: AiOutlineTrophy,
  },
  { path: '/hobbies', label: 'Hobbies', icon: AiOutlinePicture },
];

export default function Layout({ title, children, photography = false }) {
  return (
    <div className="portfolio-shell">
      <aside className="portfolio-sidebar">
        <NavLink to="/" className="portfolio-logo" aria-label="Home">
          n<span>.</span>
        </NavLink>
        <nav aria-label="Portfolio navigation">
          {items.map(({ path, label, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              title={label}
              className={({ isActive }) =>
                `portfolio-nav-link${isActive ? ' active' : ''}`
              }
            >
              <Icon aria-hidden="true" />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-signature">NIKINI <span>✳</span></div>
      </aside>
      <main className={photography ? 'portfolio-main photo-main' : 'portfolio-main placeholder-main'}>
        {!photography && <h1>{title}</h1>}
        {children}
      </main>
    </div>
  );
}
