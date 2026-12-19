import { AiOutlineCamera, AiOutlinePicture } from 'react-icons/ai';
import HobbyTile from '../components/HobbyTile';
import Layout from '../Layout';
import './Hobbies.css';

const hobbies = [
  {
    title: 'Photography',
    to: '/hobbies/photography',
    Icon: AiOutlineCamera,
    variant: 'photography',
  },
  {
    title: 'Graphics',
    to: '/hobbies/graphics',
    Icon: AiOutlinePicture,
    variant: 'graphics',
  },
];

export default function Hobbies() {
  return (
    <Layout title="Hobbies">
      <div className="hobbies-grid">
        {hobbies.map((hobby) => <HobbyTile key={hobby.title} {...hobby} />)}
      </div>
    </Layout>
  );
}
