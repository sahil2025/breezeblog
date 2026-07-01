import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import PostPage from './pages/PostPage';
import { getPostSlugs, getPostBySlug } from './utils/posts';

const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="contact" element={<ContactPage />} />
          {getPostSlugs().map((slug) => (
            <Route key={slug} path={`posts/${slug}`} element={<PostPage post={getPostBySlug(slug)} />} />
          ))}
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Router;