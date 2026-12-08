import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';

// Every page except the homepage is code-split, so first load stays small.
const Accommodation = lazy(() => import('./pages/Accommodation.jsx'));
const Dining = lazy(() => import('./pages/Dining.jsx'));
const Conferences = lazy(() => import('./pages/Conferences.jsx'));
const GalleryPage = lazy(() => import('./pages/Gallery.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

/**
 * ROUTES — to add a page: create it in src/pages, add a <Route> here and add
 * a link in src/data/navigation.js.
 */
export default function App() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-charcoal" aria-hidden="true" />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="accommodation" element={<Accommodation />} />
          <Route path="dining" element={<Dining />} />
          <Route path="conferences-events" element={<Conferences />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
