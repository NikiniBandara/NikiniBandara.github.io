import { Navigate, useParams } from 'react-router-dom';
import Layout from '../Layout';
import { organizations } from '../data/organizations';

export default function OrganizationDetails() {
  const { organization: slug } = useParams();
  const organization = organizations.find((item) => item.slug === slug);

  if (!organization) {
    return <Navigate to="/community-clubs-societies" replace />;
  }

  return (
    <Layout
      title={organization.name}
      parentLink={{
        to: '/community-clubs-societies',
        label: 'Community Service, Clubs & Societies',
      }}
    >
      <div className="organization-card__categories" aria-label="Categories">
        {organization.categories.map((category) => (
          <span className="organization-card__tag" key={category}>
            {category}
          </span>
        ))}
      </div>
    </Layout>
  );
}
