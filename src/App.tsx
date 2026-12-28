import { useCallback, useEffect, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { ServicePage } from './components/ServicePage';
import { SERVICES } from './data/services';
import { RouteKey, ServiceSlug } from './types';

function parseHashRoute(): RouteKey {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw || raw === 'demo-form' || raw === 'services-overview') {
    return { page: 'home' };
  }
  if (raw === 'about') {
    return { page: 'about' };
  }
  if (raw.startsWith('services/')) {
    const slug = raw.replace('services/', '') as ServiceSlug;
    if (SERVICES.some((s) => s.slug === slug)) {
      return { page: 'service', slug };
    }
  }
  return { page: 'home' };
}

function routeToHash(route: RouteKey): string {
  if (route.page === 'home') return '#/';
  if (route.page === 'about') return '#/about';
  return `#/services/${route.slug}`;
}

export default function App() {
  const [route, setRoute] = useState<RouteKey>(() => parseHashRoute());
  const [preselectedService, setPreselectedService] = useState<
    ServiceSlug | undefined
  >(undefined);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    if (route.page === 'home') {
      document.title =
        'Aaptive Technologies — Engineering Precision Meets Industrial Intelligence';
    } else if (route.page === 'about') {
      document.title = 'About Us — Aaptive Technologies';
    } else {
      const svc = SERVICES.find((s) => s.slug === route.slug);
      document.title = svc
        ? `${svc.shortTitle} — Aaptive Technologies`
        : 'Aaptive Technologies';
    }
  }, [route]);

  const navigate = useCallback((next: RouteKey) => {
    const targetHash = routeToHash(next);
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const bookAssessment = useCallback(
    (serviceSlug?: ServiceSlug) => {
      if (serviceSlug) {
        setPreselectedService(serviceSlug);
      }
      if (route.page !== 'home') {
        window.location.hash = '#/';
        setRoute({ page: 'home' });
        window.setTimeout(() => {
          document
            .getElementById('demo-form')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      } else {
        document
          .getElementById('demo-form')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [route.page]
  );

  const activeService =
    route.page === 'service'
      ? SERVICES.find((s) => s.slug === route.slug) ?? SERVICES[0]
      : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Header
        route={route}
        onNavigate={navigate}
        onBookAssessment={bookAssessment}
      />

      {route.page === 'home' && (
        <HomePage
          preselectedService={preselectedService}
          onNavigate={navigate}
        />
      )}

      {route.page === 'about' && (
        <AboutPage onBookAssessment={() => bookAssessment()} />
      )}

      {route.page === 'service' && activeService && (
        <ServicePage
          service={activeService}
          onNavigate={navigate}
          onBookAssessment={(slug) => bookAssessment(slug)}
        />
      )}

      <Footer onNavigate={navigate} onBookAssessment={bookAssessment} />
    </div>
  );
}
