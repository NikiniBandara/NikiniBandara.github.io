import Layout from '../Layout';
import { portfolioContent } from '../data/portfolioContent';

export default function Graphics() {
  return (
    <Layout title="Graphics" parentLink={{ to: '/hobbies', label: 'Hobbies' }}>
      <p>{portfolioContent.graphics.intro}</p>
    </Layout>
  );
}
