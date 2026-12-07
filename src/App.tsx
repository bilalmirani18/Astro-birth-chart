import { useCallback, useEffect, useState } from 'react';
import { AppRoute, Layout } from './components/Layout';
import {
  GUIDE_PAGES,
  GuideRoute,
  ZODIAC_DETAIL_PAGES,
  ZodiacRoute,
  ZodiacSlug,
} from './data/extendedPagesData';
import { BirthInput, NatalChartResult, calculateNatalChart } from './engine/astrology';
import { CalculatorPage } from './pages/CalculatorPage';
import {
  AboutPage,
  AspectsGuidePage,
  AstrologyHousesPage,
  ContactPage,
  NotFoundPage,
  PlanetaryPlacementsPage,
  PrivacyPolicyPage,
  TermsPage,
  ZodiacSignsPage,
} from './pages/ContentPages';
import { AstrologyGuideDetailPage, ZodiacSignDetailPage } from './pages/ExtendedPages';
import {
  MoonSignCalculatorPage,
  PlanetaryTransitsPage,
  RisingSignCalculatorPage,
  StelliumCalculatorPage,
  SynastryCompatibilityPage,
} from './pages/AstroToolsPages';
import { HomePage } from './pages/HomePage';

const ZODIAC_ROUTES = new Set<string>(ZODIAC_DETAIL_PAGES.map((s) => s.route));
const GUIDE_ROUTES = new Set<string>(GUIDE_PAGES.map((g) => g.route));

function normalizePath(pathname: string): AppRoute | '404' {
  const clean = pathname.replace(/\.php$/, '').replace(/\/+$/, '') || '/';
  switch (clean) {
    case '/':
    case '/index':
      return '/';
    case '/birth-chart-calculator':
    case '/results':
      return '/birth-chart-calculator';
    case '/moon-sign-calculator':
      return '/moon-sign-calculator';
    case '/rising-sign-calculator':
      return '/rising-sign-calculator';
    case '/synastry-compatibility':
      return '/synastry-compatibility';
    case '/stellium-calculator':
      return '/stellium-calculator';
    case '/planetary-transits':
      return '/planetary-transits';
    case '/zodiac-signs':
      return '/zodiac-signs';
    case '/planetary-placements':
      return '/planetary-placements';
    case '/astrology-houses':
      return '/astrology-houses';
    case '/planetary-aspects':
      return '/planetary-aspects';
    case '/about':
      return '/about';
    case '/contact':
      return '/contact';
    case '/privacy-policy':
      return '/privacy-policy';
    case '/terms':
      return '/terms';
    default:
      if (ZODIAC_ROUTES.has(clean)) {
        return clean as ZodiacRoute;
      }
      if (GUIDE_ROUTES.has(clean)) {
        return clean as GuideRoute;
      }
      return '404';
  }
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<AppRoute | '404'>(() =>
    normalizePath(window.location.pathname)
  );
  const [lastInput, setLastInput] = useState<BirthInput | null>(null);
  const [chartResult, setChartResult] = useState<NatalChartResult | null>(null);
  const [showResults, setShowResults] = useState(false);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((path: AppRoute) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCalculate = useCallback(
    (input: BirthInput) => {
      const result = calculateNatalChart(input);
      setLastInput(input);
      setChartResult(result);
      setShowResults(true);
      if (currentPath !== '/birth-chart-calculator') {
        window.history.pushState({}, '', '/birth-chart-calculator');
        setCurrentPath('/birth-chart-calculator');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPath]
  );

  const handleEditDetails = useCallback(() => {
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleCreateAnother = useCallback(() => {
    setLastInput(null);
    setChartResult(null);
    setShowResults(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isZodiacDetail =
    currentPath !== '404' && ZODIAC_ROUTES.has(currentPath);
  const isGuideDetail =
    currentPath !== '404' && GUIDE_ROUTES.has(currentPath);

  return (
    <Layout currentPath={currentPath === '404' ? '/' : currentPath} onNavigate={navigate}>
      {currentPath === '/' && (
        <HomePage onNavigate={navigate} onCalculateFromHome={handleCalculate} />
      )}
      {currentPath === '/birth-chart-calculator' && (
        <CalculatorPage
          onNavigate={navigate}
          lastInput={lastInput}
          chartResult={chartResult}
          showResults={showResults}
          onCalculate={handleCalculate}
          onEditDetails={handleEditDetails}
          onCreateAnother={handleCreateAnother}
        />
      )}
      {currentPath === '/moon-sign-calculator' && (
        <MoonSignCalculatorPage onNavigate={navigate} onOpenFullChart={handleCalculate} />
      )}
      {currentPath === '/rising-sign-calculator' && (
        <RisingSignCalculatorPage onNavigate={navigate} onOpenFullChart={handleCalculate} />
      )}
      {currentPath === '/synastry-compatibility' && (
        <SynastryCompatibilityPage onNavigate={navigate} />
      )}
      {currentPath === '/stellium-calculator' && (
        <StelliumCalculatorPage onNavigate={navigate} onOpenFullChart={handleCalculate} />
      )}
      {currentPath === '/planetary-transits' && (
        <PlanetaryTransitsPage onNavigate={navigate} />
      )}
      {currentPath === '/zodiac-signs' && <ZodiacSignsPage onNavigate={navigate} />}
      {isZodiacDetail && (
        <ZodiacSignDetailPage
          slug={currentPath.replace('/zodiac-signs/', '') as ZodiacSlug}
          onNavigate={navigate}
        />
      )}
      {isGuideDetail && (
        <AstrologyGuideDetailPage
          route={currentPath as GuideRoute}
          onNavigate={navigate}
        />
      )}
      {currentPath === '/planetary-placements' && (
        <PlanetaryPlacementsPage onNavigate={navigate} />
      )}
      {currentPath === '/astrology-houses' && <AstrologyHousesPage onNavigate={navigate} />}
      {currentPath === '/planetary-aspects' && <AspectsGuidePage onNavigate={navigate} />}
      {currentPath === '/about' && <AboutPage onNavigate={navigate} />}
      {currentPath === '/contact' && <ContactPage onNavigate={navigate} />}
      {currentPath === '/privacy-policy' && <PrivacyPolicyPage onNavigate={navigate} />}
      {currentPath === '/terms' && <TermsPage onNavigate={navigate} />}
      {currentPath === '404' && <NotFoundPage onNavigate={navigate} />}
    </Layout>
  );
}
