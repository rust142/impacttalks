import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import type { PageRoute, SeriesId } from './data/pbmuData';
import { AboutPage } from './pages/AboutPage';
import { BooksPage } from './pages/BooksPage';
import { HomePage } from './pages/HomePage';
import { PublicationsPage } from './pages/PublicationsPage';
import { SeriesPage } from './pages/SeriesPage';
import { SpeakersPage } from './pages/SpeakersPage';
import { TeamPage } from './pages/TeamPage';

const VALID_ROUTES: PageRoute[] = [
  '/',
  '/tentang-program',
  '/rangkaian-webinar',
  '/pembicara',
  '/tim',
  '/tim-projek',
  '/team-project',
  '/buku',
  '/publikasi',
  '/publikasi/galeri',
  '/publikasi/berita',
  '/registrasi',
];
function getInitialRoute(): PageRoute {
  const path = window.location.pathname as PageRoute;
  return VALID_ROUTES.includes(path) ? path : '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(getInitialRoute);
  const [activeSeriesTab, setActiveSeriesTab] = useState<SeriesId | 'all'>('series-01');
  const [registrationSeries, setRegistrationSeries] = useState<SeriesId | null>(null);

  useEffect(() => {
    if (window.location.pathname === '/registrasi') {
      const webinar = new URLSearchParams(window.location.search).get('webinar');
      const seriesId = webinar as SeriesId | null;
      if (seriesId && ['series-01', 'series-02', 'series-03'].includes(seriesId)) {
        setActiveSeriesTab(seriesId);
        setRegistrationSeries(seriesId);
      }
      setCurrentRoute('/rangkaian-webinar');
      window.history.replaceState({}, '', '/rangkaian-webinar');
    }
  }, []);

  useEffect(() => {
    function handlePopState() {
      setRegistrationSeries(null);
      setCurrentRoute(getInitialRoute());
    }
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (currentRoute === '/rangkaian-webinar' && registrationSeries) {
      document.getElementById(registrationSeries)?.scrollIntoView({ block: 'start' });
    }
  }, [currentRoute, registrationSeries]);

  function navigate(route: PageRoute, seriesId?: SeriesId) {
    setRegistrationSeries(null);
    if (seriesId) {
      setActiveSeriesTab(seriesId);
    }
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setCurrentRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#141816] flex flex-col">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />
      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={navigate} />}
        {currentRoute === '/tentang-program' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/rangkaian-webinar' && (
          <SeriesPage
            initialDetail={registrationSeries}
            activeSeriesTab={activeSeriesTab}
            onTabChange={setActiveSeriesTab}
            onNavigate={navigate}
          />
        )}
        {currentRoute === '/pembicara' && <SpeakersPage onNavigate={navigate} />}
        {(currentRoute === '/tim' || currentRoute === '/tim-projek' || currentRoute === '/team-project') && <TeamPage />}
        {currentRoute === '/buku' && <BooksPage onNavigate={navigate} />}
        {currentRoute === '/publikasi' && <PublicationsPage onNavigate={navigate} />}
        {currentRoute === '/publikasi/galeri' && <PublicationsPage onNavigate={navigate} galleryOnly />}
        {currentRoute === '/publikasi/berita' && <PublicationsPage onNavigate={navigate} newsOnly />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
