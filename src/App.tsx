import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { RouteLoadingFallback } from './components/common/RouteLoadingFallback';
import { GlobalCosmicBackdrop } from './components/ui/GlobalCosmicBackdrop';
import { HomePage } from './pages/HomePage';
import { ROUTES } from './config/site';
import { resolveLegacyHashRoute } from './lib/routeUtils';
import { useRouteSeo } from './hooks/useSeo';

// Route-based code splitting for product, legal, and 404 pages
const CampusOnePage = lazy(() =>
  import('./components/CampusOnePage').then((m) => ({ default: m.CampusOnePage }))
);
const FitCorePage = lazy(() =>
  import('./components/FitCorePage').then((m) => ({ default: m.FitCorePage }))
);
const AdmissionZenPage = lazy(() =>
  import('./components/AdmissionZenPage').then((m) => ({ default: m.AdmissionZenPage }))
);
const PrivacyPolicy = lazy(() =>
  import('./components/PrivacyPolicy').then((m) => ({ default: m.PrivacyPolicy }))
);
const TermsConditions = lazy(() =>
  import('./components/TermsConditions').then((m) => ({ default: m.TermsConditions }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

/**
 * Handles:
 * 1. Backward-compatible redirection for legacy hash URLs (e.g. /#campusone -> /products/campusone)
 * 2. Smooth anchor scrolling on route/hash navigation (e.g. /products/campusone#demo-request)
 * 3. Scroll-to-top on clean route transitions
 */
const ScrollAndHashManager: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  useRouteSeo(location.pathname);

  useEffect(() => {
    // Redirect legacy hash routes when arriving on homepage
    const legacyRedirect = resolveLegacyHashRoute(location.pathname, location.hash);
    if (legacyRedirect) {
      navigate(legacyRedirect, { replace: true });
      return;
    }

    // Handle in-page anchor hashes on any route
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 120);
      return () => clearTimeout(timer);
    }

    // Scroll to top on standard route changes
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash, navigate]);

  return null;
};

const AppRoutes: React.FC = () => {
  const navigate = useNavigate();

  const goHome = () => navigate(ROUTES.HOME);
  const goContact = () => navigate(`${ROUTES.HOME}#contact`);

  return (
    <>
      <GlobalCosmicBackdrop />
      <div className="app-shell-foreground">
        <ScrollAndHashManager />
        <Suspense fallback={<RouteLoadingFallback />}>
          <Routes>
            <Route path={ROUTES.HOME} element={<HomePage />} />
            <Route
              path={ROUTES.CAMPUSONE}
              element={<CampusOnePage onBackToHome={goHome} onNavigateToContact={goContact} />}
            />
            <Route
              path={ROUTES.FITCORE}
              element={<FitCorePage onBackToHome={goHome} onNavigateToContact={goContact} />}
            />
            <Route
              path={ROUTES.ADMISSIONZEN}
              element={<AdmissionZenPage onBackToHome={goHome} onNavigateToContact={goContact} />}
            />
            <Route
              path={ROUTES.PRIVACY}
              element={
                <PrivacyPolicy
                  onBackToHome={goHome}
                  onNavigateToTerms={() => navigate(ROUTES.TERMS)}
                />
              }
            />
            <Route
              path={ROUTES.TERMS}
              element={
                <TermsConditions
                  onBackToHome={goHome}
                  onNavigateToPrivacy={() => navigate(ROUTES.PRIVACY)}
                />
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </div>
    </>
  );
};

export function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
