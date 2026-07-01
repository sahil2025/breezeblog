import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import fs from 'fs';
import matter from 'gray-matter';
import markdown from 'vite-plugin-md';

// Function to read markdown files and extract front matter
function readMarkdownFiles() {
  const posts = [];
  const postsPath = path.join(__dirname, 'content/posts');
  fs.readdirSync(postsPath).forEach((file) => {
    if (path.extname(file) === '.md') {
      const filePath = path.join(postsPath, file);
      const fileContent = fs.readFileSync(filePath, 'utf8');
      const { data, content } = matter(fileContent);
      posts.push({ ...data, content, slug: file.replace('.md', '') });
    }
  });
  return posts;
}

// Vite configuration
export default defineConfig({
  plugins: [
    react(),
    markdown({
      // Options for markdown plugin
      markdownItOptions: {
        html: true,
        linkify: true,
      },
    }),
  ],
  // Build configuration
  build: {
    outDir: 'dist',
  },
  // Server configuration
  server: {
    port: 3000,
  },
  // Resolve configuration
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
  // Define environment variables
  define: {
    __POSTS__: JSON.stringify(readMarkdownFiles()),
  },
});