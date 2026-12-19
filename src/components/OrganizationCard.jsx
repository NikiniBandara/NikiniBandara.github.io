import { Link } from 'react-router-dom';
import './OrganizationCard.css';

export default function OrganizationCard({ organization }) {
  return (
    <Link
      className="organization-card"
      to={`/community-clubs-societies/${organization.slug}`}
    >
      <span className="organization-card__name">{organization.name}</span>
      <span className="organization-card__categories" aria-label="Categories">
        {organization.categories.map((category) => (
          <span className="organization-card__tag" key={category}>
            {category}
          </span>
        ))}
      </span>
      <span className="organization-card__arrow" aria-hidden="true">↗</span>
    </Link>
  );
}
