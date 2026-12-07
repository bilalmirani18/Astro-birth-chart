import { Check, ChevronDown, Menu, Palette, X } from 'lucide-react';
import { ReactNode, useEffect, useRef, useState } from 'react';
import {
  GUIDE_PAGES,
  GuideRoute,
  ZODIAC_DETAIL_PAGES,
  ZodiacRoute,
} from '../data/extendedPagesData';
import { ASTRO_THEMES, THEME_STORAGE_KEY, ThemeId } from '../data/themes';
import { BrandLogo } from './BrandLogo';

export type ToolRoute =
  | '/moon-sign-calculator'
  | '/rising-sign-calculator'
  | '/synastry-compatibility'
  | '/stellium-calculator'
  | '/planetary-transits';

export type AppRoute =
  | '/'
  | '/birth-chart-calculator'
  | '/zodiac-signs'
  | '/planetary-placements'
  | '/astrology-houses'
  | '/planetary-aspects'
  | '/about'
  | '/contact'
  | '/privacy-policy'
  | '/terms'
  | ZodiacRoute
  | GuideRoute
  | ToolRoute;

interface LayoutProps {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute) => void;
  children: ReactNode;
}

const ASTRO_TOOL_LINKS: Array<{ label: string; desc: string; path: AppRoute }> = [
  {
    label: 'Full Birth Chart Calculator',
    desc: '10 planets, 12 houses & SVG wheel',
    path: '/birth-chart-calculator',
  },
  {
    label: 'Moon Sign & Phase Calculator',
    desc: 'Lunar sign, phase & Janma Rasi',
    path: '/moon-sign-calculator',
  },
  {
    label: 'Rising Sign Calculator',
    desc: 'Ascendant, Midheaven & Chart Ruler',
    path: '/rising-sign-calculator',
  },
  {
    label: 'Synastry Compatibility',
    desc: 'Two-chart relationship aspects',
    path: '/synastry-compatibility',
  },
  {
    label: 'Stellium & Dominant Finder',
    desc: '3+ planet cluster scanner',
    path: '/stellium-calculator',
  },
  {
    label: 'Live Planetary Transits',
    desc: 'Today’s sky degrees & retrogrades',
    path: '/planetary-transits',
  },
];

const TOOL_ROUTE_SET = new Set<string>(ASTRO_TOOL_LINKS.map((t) => t.path));

const PRIMARY_NAV: Array<{ label: string; path: AppRoute }> = [
  { label: 'Home', path: '/' },
  { label: 'Zodiac Signs', path: '/zodiac-signs' },
  { label: 'Planets', path: '/planetary-placements' },
  { label: 'Houses', path: '/astrology-houses' },
  { label: 'About', path: '/about' },
];

export function Layout({ currentPath, onNavigate, children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [activeTheme, setActiveTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
      return saved && ASTRO_THEMES.some((t) => t.id === saved) ? saved : 'midnight';
    } catch {
      return 'midnight';
    }
  });
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const toolsMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', activeTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, activeTheme);
    } catch {
      // ignore storage errors
    }
  }, [activeTheme]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
      if (toolsMenuRef.current && !toolsMenuRef.current.contains(e.target as Node)) {
        setToolsOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setThemeOpen(false);
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleNavClick = (path: AppRoute) => {
    setMobileOpen(false);
    setToolsOpen(false);
    onNavigate(path);
  };

  const isToolActive = TOOL_ROUTE_SET.has(currentPath);

  return (
    <div className="min-h-screen flex flex-col celestial-backdrop text-[#F5F3FF]">
      {/* Header — 3-Zone Top Bar Contract */}
      <header className="no-print sticky top-0 z-40 border-b border-[#B8A5FF]/15 bg-[#0B1020]/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Brand Logo Lockup */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/');
            }}
            className="inline-flex items-center whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
            aria-label="AstroBirthChart Home"
          >
            <BrandLogo variant="header" />
          </a>

          {/* Zone 2: Primary Text Nav Links (desktop) */}
          <nav className="hidden lg:flex items-center gap-6" aria-label="Primary Navigation">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/');
              }}
              aria-current={currentPath === '/' ? 'page' : undefined}
              className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b ${
                currentPath === '/'
                  ? 'text-[#D9B76E] border-[#D9B76E]'
                  : 'text-[#A5ADC4] border-transparent hover:text-[#F5F3FF] hover:border-[#B8A5FF]/40'
              }`}
            >
              Home
            </a>

            <div ref={toolsMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setToolsOpen((v) => !v)}
                aria-expanded={toolsOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b cursor-pointer ${
                  isToolActive
                    ? 'text-[#D9B76E] border-[#D9B76E]'
                    : 'text-[#A5ADC4] border-transparent hover:text-[#F5F3FF] hover:border-[#B8A5FF]/40'
                }`}
              >
                <span>Astro Tools</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${toolsOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {toolsOpen && (
                <div
                  role="menu"
                  aria-label="Astrology Tools"
                  className="absolute left-0 mt-3 w-72 rounded-xl border border-[#B8A5FF]/25 bg-[#101729] p-2 shadow-2xl z-50 space-y-1"
                >
                  {ASTRO_TOOL_LINKS.map((tool) => {
                    const selected = currentPath === tool.path;
                    return (
                      <a
                        key={tool.path}
                        href={tool.path}
                        role="menuitem"
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(tool.path);
                        }}
                        className={`block rounded-lg px-3 py-2 transition-colors ${
                          selected
                            ? 'bg-[#171F35] border border-[#D9B76E]/45'
                            : 'hover:bg-[#171F35]/70 border border-transparent'
                        }`}
                      >
                        <span className="block text-xs font-semibold text-[#F5F3FF]">
                          {tool.label}
                        </span>
                        <span className="block text-[11px] text-[#A5ADC4] mt-0.5">
                          {tool.desc}
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {PRIMARY_NAV.slice(1).map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-medium whitespace-nowrap shrink-0 pb-0.5 transition-colors border-b ${
                    active
                      ? 'text-[#D9B76E] border-[#D9B76E]'
                      : 'text-[#A5ADC4] border-transparent hover:text-[#F5F3FF] hover:border-[#B8A5FF]/40'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Theme Selector + Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div ref={themeMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setThemeOpen((v) => !v)}
                aria-expanded={themeOpen}
                aria-haspopup="menu"
                aria-label="Choose visual theme"
                title="Change Website Theme"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-[#B8A5FF]/25 bg-[#171F35] text-xs font-medium text-[#F5F3FF] hover:border-[#D9B76E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Palette className="w-4 h-4 text-[#D9B76E]" />
                <span className="hidden xl:inline">Themes</span>
              </button>

              {themeOpen && (
                <div
                  role="menu"
                  aria-label="Website Theme Options"
                  className="absolute right-0 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-[#B8A5FF]/25 bg-[#101729] p-2.5 shadow-2xl z-50 space-y-1"
                >
                  <p className="px-2 py-1 text-[11px] font-semibold text-[#D9B76E]">
                    Choose Celestial Theme
                  </p>
                  {ASTRO_THEMES.map((theme) => {
                    const selected = activeTheme === theme.id;
                    return (
                      <button
                        key={theme.id}
                        type="button"
                        role="menuitemradio"
                        aria-checked={selected}
                        onClick={() => {
                          setActiveTheme(theme.id);
                          setThemeOpen(false);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg flex items-start gap-2.5 transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#171F35] border border-[#D9B76E]/50'
                            : 'hover:bg-[#171F35]/60 border border-transparent'
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="mt-0.5 w-6 h-6 rounded-md border border-white/15 shrink-0 grid grid-cols-2 overflow-hidden"
                        >
                          <span style={{ backgroundColor: theme.swatches.bg }} />
                          <span style={{ backgroundColor: theme.swatches.card }} />
                          <span style={{ backgroundColor: theme.swatches.primary }} />
                          <span style={{ backgroundColor: theme.swatches.secondary }} />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="flex items-center justify-between gap-2 text-xs font-semibold text-[#F5F3FF]">
                            <span>{theme.name}</span>
                            {selected && <Check className="w-3.5 h-3.5 text-[#D9B76E] shrink-0" />}
                          </span>
                          <span className="block text-[11px] text-[#A5ADC4] leading-snug mt-0.5">
                            {theme.vibe}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="/birth-chart-calculator"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick('/birth-chart-calculator');
              }}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold rounded-lg bg-[#D9B76E] text-[#0B1020] hover:bg-[#e5c784] transition-colors whitespace-nowrap shrink-0"
            >
              Create My Birth Chart
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#B8A5FF]/20 bg-[#171F35] text-[#F5F3FF] hover:border-[#D9B76E]/50 transition-colors"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-[#B8A5FF]/15 bg-[#101729] px-4 py-4 space-y-1 max-h-[80vh] overflow-y-auto"
          >
            <p className="px-3 pt-1 pb-1 text-[11px] font-semibold text-[#D9B76E]">
              Free Astro Tools
            </p>
            {ASTRO_TOOL_LINKS.map((tool) => {
              const active = currentPath === tool.path;
              return (
                <a
                  key={tool.path}
                  href={tool.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(tool.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#171F35] text-[#D9B76E]'
                      : 'text-[#F5F3FF] hover:bg-[#171F35]/60'
                  }`}
                >
                  {tool.label}
                </a>
              );
            })}
            <p className="px-3 pt-3 pb-1 text-[11px] font-semibold text-[#B8A5FF] border-t border-[#B8A5FF]/12">
              Guides &amp; Pages
            </p>
            {[
              ...PRIMARY_NAV,
              { label: 'Aspects Guide', path: '/planetary-aspects' as AppRoute },
              { label: 'Contact', path: '/contact' as AppRoute },
            ].map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#171F35] text-[#D9B76E]'
                      : 'text-[#F5F3FF] hover:bg-[#171F35]/60'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="pt-2">
              <a
                href="/birth-chart-calculator"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/birth-chart-calculator');
                }}
                className="block w-full text-center px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#D9B76E] text-[#0B1020] hover:bg-[#e5c784] transition-colors"
              >
                Create My Birth Chart
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="no-print border-t border-[#B8A5FF]/15 bg-[#0B1020] mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div>
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/');
                }}
                className="inline-flex items-center hover:opacity-90 transition-opacity"
                aria-label="AstroBirthChart Home"
              >
                <BrandLogo variant="footer" />
              </a>
              <p className="mt-3 text-sm text-[#A5ADC4] leading-relaxed">
                Free online astrology birth chart calculator built with real astronomical
                ephemeris calculations, tropical and sidereal zodiacs, and clear interpretations.
              </p>
            </div>

            <div>
              <h2 className="font-sans text-sm font-semibold text-[#F5F3FF] mb-3">
                Astro Tools
              </h2>
              <ul className="space-y-2 text-sm text-[#A5ADC4]">
                {ASTRO_TOOL_LINKS.map((tool) => (
                  <li key={tool.path}>
                    <a
                      href={tool.path}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(tool.path);
                      }}
                      className="hover:text-[#D9B76E] transition-colors"
                    >
                      {tool.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-sm font-semibold text-[#F5F3FF] mb-3">
                Astrology Guides
              </h2>
              <ul className="space-y-2.5 text-sm text-[#A5ADC4]">
                <li>
                  <a
                    href="/astrology-houses"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/astrology-houses');
                    }}
                    className="hover:text-[#D9B76E] transition-colors"
                  >
                    The 12 Houses
                  </a>
                </li>
                <li>
                  <a
                    href="/planetary-aspects"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/planetary-aspects');
                    }}
                    className="hover:text-[#D9B76E] transition-colors"
                  >
                    Planetary Aspects Guide
                  </a>
                </li>
                <li>
                  <a
                    href="/about"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/about');
                    }}
                    className="hover:text-[#D9B76E] transition-colors"
                  >
                    Calculation Methodology
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-sm font-semibold text-[#F5F3FF] mb-3">
                Site & Legal
              </h2>
              <ul className="space-y-2.5 text-sm text-[#A5ADC4]">
                <li>
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/contact');
                    }}
                    className="hover:text-[#D9B76E] transition-colors"
                  >
                    Contact
                  </a>
                </li>
                <li>
                  <a
                    href="/privacy-policy"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/privacy-policy');
                    }}
                    className="hover:text-[#D9B76E] transition-colors"
                  >
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a
                    href="/terms"
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick('/terms');
                    }}
                    className="hover:text-[#D9B76E] transition-colors"
                  >
                    Terms of Use
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-sans text-sm font-semibold text-[#F5F3FF] mb-3">
                Deep-Dive Guides
              </h2>
              <ul className="space-y-2 text-sm text-[#A5ADC4]">
                {GUIDE_PAGES.map((guide) => (
                  <li key={guide.route}>
                    <a
                      href={guide.route}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(guide.route);
                      }}
                      className="hover:text-[#D9B76E] transition-colors"
                    >
                      {guide.shortTitle}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 12 Zodiac Sign Pages Row */}
          <div className="mt-10 pt-6 border-t border-[#B8A5FF]/12">
            <h2 className="font-sans text-xs font-semibold text-[#F5F3FF] mb-3">
              Zodiac Sign Guides
            </h2>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#A5ADC4]">
              {ZODIAC_DETAIL_PAGES.map((sign) => (
                <a
                  key={sign.slug}
                  href={sign.route}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(sign.route);
                  }}
                  className="hover:text-[#D9B76E] transition-colors whitespace-nowrap"
                >
                  {sign.glyph} {sign.name}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#B8A5FF]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A5ADC4]">
            <p>© {new Date().getFullYear()} AstroBirthChart. Free astronomical natal chart calculator.</p>
            <p className="max-w-xl">
              Disclaimer: Astrological interpretations are provided for personal reflection,
              education, and cultural exploration—not medical, legal, or financial advice.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
