import React, { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SolutionsSection } from './components/SolutionsSection';
import { EcosystemSection } from './components/EcosystemSection';
import { VisionSection } from './components/VisionSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalPage } from './components/LegalPage';
import { useScrollReveal } from './hooks/useScrollReveal';

type RouteView = 'home' | 'privacidade' | 'termos';

function getRouteFromPath(): RouteView {
  const path = window.location.pathname.replace(/\/+$/, '');
  if (path === '/privacidade') return 'privacidade';
  if (path === '/termos') return 'termos';
  return 'home';
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteView>(getRouteFromPath);

  useScrollReveal(route);

  useEffect(() => {
    const onPopState = () => setRoute(getRouteFromPath());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (next: RouteView) => {
    const targetPath = next === 'home' ? '/' : `/${next}`;
    window.history.pushState({}, '', targetPath);
    setRoute(next);
  };

  if (route === 'privacidade' || route === 'termos') {
    return <LegalPage type={route} onBack={() => navigate('home')} />;
  }

  return (
    <div className="vertex-app">
      <Header />
      <main>
        <Hero />
        <AboutSection />
        <SolutionsSection />
        <EcosystemSection />
        <VisionSection />
        <ContactSection />
      </main>
      <Footer onNavigateLegal={(page) => navigate(page)} />
    </div>
  );
};

export default App;
