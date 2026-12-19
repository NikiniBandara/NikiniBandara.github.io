import Layout from '../Layout';
import { portfolioContent } from '../data/portfolioContent';

export default function Graphics() {
  return (
    <Layout title="Graphics">
      <p>{portfolioContent.graphics.intro}</p>
    </Layout>
  );
}
