import { useEffect, useRef } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
  return <div ref={host} />;
}
