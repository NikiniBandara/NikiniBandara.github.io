import { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Layout from './Layout';
import { mountPhotography } from './photographyView.js';
import './photography.css';

export default function Photography() {
  const host = useRef(null);
  const { collection = '' } = useParams();
  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
    return mountPhotography(host.current, {
      slug: collection,
      navigate: slug => navigate(`/hobbies/photography${slug ? `/${slug}` : ''}`),
    });
  }, [collection, navigate]);
  const photographyContent = <div ref={host} />;

  if (collection) {
    return <main className="photo-gallery-main">{photographyContent}</main>;
  }

  return (
    <Layout photography parentLink={{ to: '/hobbies', label: 'Hobbies' }}>
      {photographyContent}
    </Layout>
  );
}
