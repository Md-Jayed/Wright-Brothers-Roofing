/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CONTENT_PAGES } from './data/siteData';
import { HomePage } from './pages/HomePage';
import { ContentPage } from './pages/ContentPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { ShowcasePage } from './pages/ShowcasePage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
          <Route path="/showcase" element={<ShowcasePage />} />
          <Route path="/contact-us" element={<ContactPage />} />

          {CONTENT_PAGES.map((page) => (
            <Route
              key={page.slug}
              path={page.path}
              element={<ContentPage slug={page.slug} />}
            />
          ))}

          {/* Legacy .php URL redirects */}
          <Route path="/home.php" element={<Navigate to="/" replace />} />
          <Route path="/testimonials.php" element={<Navigate to="/testimonials" replace />} />
          <Route path="/showcase.php" element={<Navigate to="/showcase" replace />} />
          <Route path="/contact-us.php" element={<Navigate to="/contact-us" replace />} />
          {CONTENT_PAGES.map((page) => (
            <Route
              key={`${page.slug}-php`}
              path={`${page.path}.php`}
              element={<Navigate to={page.path} replace />}
            />
          ))}

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
