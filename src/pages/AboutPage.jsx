import React from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';

const AboutPage = () => {
  try {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-[#0b0f19] text-[#10b981]">
        <Header />
        <div className="glassmorphism-card p-12 rounded-2xl shadow-lg shadow-[#6366f1]">
          <h1 className="text-3xl font-bold mb-4">About BreezeBlog</h1>
          <p className="text-lg mb-4">
            BreezeBlog is a lightweight static blog website built with React, Vite, and TailwindCSS.
          </p>
          <p className="text-lg mb-4">
            Content is pre-rendered from markdown files using Vite plugins. React Router handles client-side navigation for Home, About, Contact, and post pages.
          </p>
          <Link to="/" className="text-lg text-[#38bdf8] hover:scale-105 transition duration-200">
            Back to Home
          </Link>
        </div>
      </div>
    );
  } catch (error) {
    return <div>Error: {error.message}</div>;
  }
};

export default AboutPage;