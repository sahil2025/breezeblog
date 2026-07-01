# BreezeBlog

A lightweight static blog website built with React, Vite, and TailwindCSS.

## Features

* Pre-rendered content from markdown files using Vite plugins
* Client-side navigation with React Router for Home, About, Contact, and post pages
* Responsive styling across devices with zero runtime backend dependencies

## Project Structure

* `vite.config.js`: Vite configuration file
* `tailwind.config.js`: TailwindCSS configuration file
* `postcss.config.js`: PostCSS configuration file
* `src/utils/posts.js`: Utility functions for working with posts
* `content/posts/welcome.md`: Example markdown post
* `package.json`: Project dependencies and scripts
* `index.html`: HTML entry point
* `src/main.jsx`: Main application component
* `src/App.jsx`: App component
* `src/index.css`: Global CSS styles
* `src/router.jsx`: React Router configuration
* `src/components/Header.jsx`: Header component
* `src/components/PostCard.jsx`: Post card component
* `src/pages/HomePage.jsx`: Home page component
* `src/pages/AboutPage.jsx`: About page component
* `src/pages/ContactPage.jsx`: Contact page component
* `src/pages/PostPage.jsx`: Post page component

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`
3. Build for production: `npm run build`
4. Serve production build: `npm run serve`

## Contributing

Contributions are welcome! Please submit a pull request with your changes.

## License

MIT License

Copyright (c) 2023 BreezeBlog

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.