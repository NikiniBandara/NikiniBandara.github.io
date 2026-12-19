import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import Layout from './Layout';
import CommunityOrganizations from './pages/CommunityOrganizations';
import Graphics from './pages/Graphics';
import Hobbies from './pages/Hobbies';
import Home from './pages/Home';
import OrganizationDetails from './pages/OrganizationDetails';
import Photography from './Photography';
import SoftwareProjects from './pages/SoftwareProjects';

function LegacyPhotographyRedirect() {
  const { collection } = useParams();
  const destination = collection
    ? `/hobbies/photography/${collection}`
    : '/hobbies/photography';

  return <Navigate to={destination} replace />;
}

function NotFound() {
  return (
    <Layout title="Page not found">
      <p>This page could not be found.</p>
    </Layout>
  );
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/software-projects" element={<SoftwareProjects />} />
        <Route path="/community-clubs-societies" element={<CommunityOrganizations />} />
        <Route
          path="/community-clubs-societies/:organization"
          element={<OrganizationDetails />}
        />
        <Route path="/hobbies" element={<Hobbies />} />
        <Route path="/hobbies/photography" element={<Photography />} />
        <Route path="/hobbies/photography/:collection" element={<Photography />} />
        <Route path="/hobbies/graphics" element={<Graphics />} />

        {/* Keep previously published hash routes working. */}
        <Route path="/projects" element={<Navigate to="/software-projects" replace />} />
        <Route
          path="/extra"
          element={<Navigate to="/community-clubs-societies" replace />}
        />
        <Route path="/graphics" element={<Navigate to="/hobbies/graphics" replace />} />
        <Route path="/photography" element={<LegacyPhotographyRedirect />} />
        <Route path="/photography/:collection" element={<LegacyPhotographyRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </HashRouter>
  );
}
