import OrganizationCard from '../components/OrganizationCard';
import Layout from '../Layout';
import { organizations } from '../data/organizations';
import { portfolioContent } from '../data/portfolioContent';
import './CommunityOrganizations.css';

export default function CommunityOrganizations() {
  return (
    <Layout title="Community Service, Clubs & Societies">
      <p>{portfolioContent.community.highlights}</p>
      <div className="organization-grid">
        {organizations.map((organization) => (
          <OrganizationCard key={organization.slug} organization={organization} />
        ))}
      </div>
    </Layout>
  );
}
