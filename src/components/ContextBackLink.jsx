import { Link } from 'react-router-dom';
import './ContextBackLink.css';

export default function ContextBackLink({ to, label, className = '' }) {
  const classes = ['context-back-link', className].filter(Boolean).join(' ');

  return (
    <Link className={classes} to={to} aria-label={`Back to ${label}`}>
      <span className="context-back-link__arrow" aria-hidden="true">←</span>
      <span>{label}</span>
    </Link>
  );
}
