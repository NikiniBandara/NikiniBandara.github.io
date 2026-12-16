import { HashRouter, Routes, Route, Link, Navigate } from 'react-router-dom';
import Layout from './Layout';
import Photography from './Photography';
function Home() { return <Layout title="Home"><p>Hardworking undergraduate with a motivated attitude and strong technical + creative skills.</p><Link className="photo-entry" to="/photography">Explore photography <span aria-hidden="true">↗</span></Link></Layout>; }
function Projects() { return <Layout title="Software Projects"><p>Java systems, React apps, database projects, and academic work.</p></Layout>; }
function Extra() { return <Layout title="Extra Curricular"><p>LEO Club activities, NASA Space Apps Challenge, leadership roles.</p></Layout>; }
function Graphics() { return <Layout title="Graphics"><p>Posters, flyers, branding, and UI design work.</p></Layout>; }
export default function App() {
  return <HashRouter><Routes>
    <Route path="/" element={<Home/>}/><Route path="/projects" element={<Projects/>}/><Route path="/extra" element={<Extra/>}/><Route path="/photography/:collection?" element={<Layout photography><Photography/></Layout>}/><Route path="/graphics" element={<Graphics/>}/><Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes></HashRouter>;
}
