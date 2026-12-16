import React, { useEffect } from 'react';
import { Main, Research, Publications, Project, Navigation, Footer } from './components';
import './index.scss';
import Printing from './components/Printing';
import Photography from './components/Photography';

const pages: Record<string, { title: string; component: React.ReactNode }> = {
  'index.html': { title: 'Home', component: <Main /> },
  'research.html': { title: 'Research', component: <Research /> },
  'publications.html': { title: 'Publications', component: <Publications /> },
  'photography.html': { title: 'Travels in Light and Shadow', component: <Photography /> },
  '3d-printing.html': { title: '3D Printing', component: <Printing /> },
  'projects.html': { title: 'Projects', component: <Project /> },
};
function App() {
  const path = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';
  const page = pages[path];
  useEffect(() => { document.title = `${page?.title || 'Page not found'} · Pranav Ponnivalavan`; }, [page]);
  return (
    <div className="aero-site">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="atmosphere" aria-hidden="true" />
      <Navigation currentPage={path} />
      <main id="main-content">
        {page ? page.component : <section className="not-found"><h1>Page not found</h1><a href="/">Return home ↗</a></section>}
      </main>
      <Footer />
    </div>
  );
}
export default App;
