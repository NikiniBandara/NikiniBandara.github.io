import { Link } from 'react-router-dom';
import './HobbyTile.css';

export default function HobbyTile({ title, to, Icon, variant }) {
  return (
    <Link className={`hobby-tile hobby-tile--${variant}`} to={to}>
      <span className="hobby-tile__art" aria-hidden="true">
        <Icon />
      </span>
      <span className="hobby-tile__title">{title}</span>
      <span className="hobby-tile__arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
