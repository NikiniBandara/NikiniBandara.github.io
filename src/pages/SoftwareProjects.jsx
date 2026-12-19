import Layout from '../Layout';
import { portfolioContent } from '../data/portfolioContent';

export default function SoftwareProjects() {
  return (
    <Layout title="Software Projects">
      <p>{portfolioContent.softwareProjects.intro}</p>
    </Layout>
  );
}
