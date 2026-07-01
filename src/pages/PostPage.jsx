import React from 'react';
import { useParams } from 'react-router-dom';
import { getPostBySlug } from '../utils/posts';
import Header from '../components/Header';
import PostCard from '../components/PostCard';

const PostPage = () => {
  const { slug } = useParams();
  const post = getPostBySlug(slug);

  if (!post) {
    return (
      <div className="flex justify-center items-center h-screen">
        <h1 className="text-3xl text-emerald-500">Post not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-4 pt-6 md:p-6 lg:p-8 bg-slate-900 rounded-lg shadow-lg">
      <Header />
      <PostCard post={post} />
    </div>
  );
};

export default PostPage;