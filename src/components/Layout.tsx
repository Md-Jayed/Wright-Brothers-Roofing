import { ReactNode, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { LEGACY_HASH_MAP } from '../data/siteData';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();

  // Compatibility with legacy hashbang URLs (e.g., /#!about-us -> /about-us)
  useEffect(() => {
    if (location.hash.startsWith('#!')) {
      const slug = location.hash.slice(2).replace(/^\//, '');
      const target = LEGACY_HASH_MAP[slug];
      if (target) {
        navigate(target, { replace: true });
      }
    }
  }, [location.hash, navigate]);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#253247] overflow-x-hidden">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B1F3A] focus:text-white focus:rounded-md"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
