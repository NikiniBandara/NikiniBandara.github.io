import { Link } from 'react-router-dom';
import Layout from '../Layout';
import { portfolioContent } from '../data/portfolioContent';

export default function Home() {
  return (
    <Layout title="Home">
      <p>{portfolioContent.home.intro}</p>
      <Link className="photo-entry" to="/hobbies/photography">
        Explore photography <span aria-hidden="true">↗</span>
      </Link>
    </Layout>
  );
}
