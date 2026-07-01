import React from 'react';
import { Link } from 'react-router-dom';
import { getPostSlugs } from '../utils/posts';

const Header = () => {
  const [postSlugs, setPostSlugs] = React.useState([]);

  React.useEffect(() => {
    try {
      const fetchPostSlugs = async () => {
        const slugs = await getPostSlugs();
        setPostSlugs(slugs);
      };
      fetchPostSlugs();
    } catch (error) {
      console.error('Failed to fetch post slugs:', error);
    }
  }, []);

  return (
    <header className="bg-[#0b0f19] py-4">
      <nav className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-[#10b981] hover:scale-105 transition-transform">
          BreezeBlog
        </Link>
        <ul className="flex items-center space-x-4">
          <li>
            <Link to="/about" className="text-[#6366f1] hover:scale-105 transition-transform">
              About
            </Link>
          </li>
          <li>
            <Link to="/contact" className="text-[#38bdf8] hover:scale-105 transition-transform">
              Contact
            </Link>
          </li>
          {postSlugs.map((slug) => (
            <li key={slug}>
              <Link to={`/posts/${slug}`} className="text-[#f472b6] hover:scale-105 transition-transform">
                {slug}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Header;