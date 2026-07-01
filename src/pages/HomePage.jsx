import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import PostCard from '../components/PostCard';
import { getAllPosts } from '../utils/posts';

const HomePage = () => {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen flex flex-col bg-[#0b0f19] text-white">
      <Header />
      <main className="flex-1 container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h1 className="text-3xl font-bold mb-4">Welcome to BreezeBlog</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {posts.map((post) => (
            <Link to={`/posts/${post.slug}`} key={post.slug}>
              <PostCard post={post} />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default HomePage;