import React from 'react';
import { Link } from 'react-router-dom';
import { getPostBySlug } from '../utils/posts';

const PostCard = ({ slug, title, excerpt, date }) => {
  try {
    const post = getPostBySlug(slug);
    if (!post) {
      throw new Error(`Post not found for slug: ${slug}`);
    }

    return (
      <Link to={`/posts/${slug}`} className="block">
        <div className="glassmorphism-card p-6 rounded-2xl shadow-md shadow-indigo-500/40">
          <h2 className="text-2xl font-bold text-emerald-400">{title}</h2>
          <p className="text-lg text-slate-300">{excerpt}</p>
          <p className="text-sm text-slate-500">{date}</p>
        </div>
      </Link>
    );
  } catch (error) {
    console.error('Error rendering PostCard:', error);
    return null;
  }
};

export default PostCard;