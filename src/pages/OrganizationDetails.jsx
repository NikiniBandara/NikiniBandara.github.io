import { Link, Navigate, useParams } from 'react-router-dom';
import Layout from '../Layout';
import { organizations } from '../data/organizations';

export default function OrganizationDetails() {
  const { organization: slug } = useParams();
  const organization = organizations.find((item) => item.slug === slug);

  if (!organization) {
    return <Navigate to="/community-clubs-societies" replace />;
  }

  return (
    <Layout title={organization.name}>
      <div className="organization-card__categories" aria-label="Categories">
        {organization.categories.map((category) => (
          <span className="organization-card__tag" key={category}>
            {category}
          </span>
        ))}
      </div>
      <p>
        <Link className="photo-entry" to="/community-clubs-societies">
          All organizations <span aria-hidden="true">↗</span>
        </Link>
      </p>
    </Layout>
  );
}
