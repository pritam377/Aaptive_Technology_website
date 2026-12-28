import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SERVICES } from '../data/services';
import { RouteKey, ServiceSlug } from '../types';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  route: RouteKey;
  onNavigate: (route: RouteKey) => void;
  onBookAssessment: (preselectService?: ServiceSlug) => void;
}

export function Header({ route, onNavigate, onBookAssessment }: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const activeService =
    route.page === 'service'
      ? SERVICES.find((s) => s.slug === route.slug)
      : undefined;

  const ctaLabel = activeService
    ? activeService.headerCta
    : 'Book Technical Assessment';

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleNavClick = (next: RouteKey) => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onNavigate(next);
  };

  const handleCtaClick = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
    onBookAssessment(activeService?.slug);
  };

  return (
    <header className="sticky top-0 z-30 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick({ page: 'home' })}
          className="flex items-center shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          aria-label="Aaptive Technologies Home"
        >
          <span className="hidden sm:inline-flex">
            <BrandMark size="md" />
          </span>
          <span className="inline-flex sm:hidden">
            <BrandMark size="sm" />
          </span>
        </button>

        {/* Zone 2: Desktop Primary Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'about' })}
            className={`text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1 py-1 ${
              route.page === 'about'
                ? 'text-light-secondary underline underline-offset-4'
                : 'text-light-on-surface-variant hover:text-light-on-surface hover:underline underline-offset-4'
            }`}
          >
            About Us
          </button>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={dropdownOpen}
              aria-haspopup="menu"
              onClick={() => setDropdownOpen((prev) => !prev)}
              className={`inline-flex items-center gap-1 text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1 py-1 ${
                route.page === 'service' || dropdownOpen
                  ? 'text-light-secondary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  dropdownOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {dropdownOpen && (
              <div
                role="menu"
                className="absolute left-0 top-full mt-2 w-80 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-lg p-2 z-40"
              >
                <div className="flex flex-col gap-0.5">
                  {SERVICES.map((svc) => {
                    const isActive =
                      route.page === 'service' && route.slug === svc.slug;
                    return (
                      <button
                        key={svc.slug}
                        type="button"
                        role="menuitem"
                        onClick={() =>
                          handleNavClick({ page: 'service', slug: svc.slug })
                        }
                        className={`w-full text-left flex flex-col gap-0.5 p-2.5 rounded-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue ${
                          isActive
                            ? 'bg-light-surface-container-low'
                            : 'hover:bg-light-surface-container-low'
                        }`}
                      >
                        <span
                          className={`text-[14px] font-semibold leading-5 ${
                            isActive
                              ? 'text-light-secondary'
                              : 'text-light-on-surface'
                          }`}
                        >
                          {svc.shortTitle}
                        </span>
                        <span className="text-[13px] leading-[18px] text-light-on-surface-variant">
                          {svc.navSubtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setDropdownOpen(false);
              onBookAssessment(activeService?.slug);
            }}
            className="text-[14px] font-semibold leading-5 text-light-on-surface-variant hover:text-light-on-surface hover:underline underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded px-1 py-1"
          >
            Contact Us
          </button>
        </nav>

        {/* Zone 3: Desktop Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-light-primary text-light-on-primary text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
          >
            {ctaLabel}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCtaClick}
            className="inline-flex items-center justify-center px-3 py-2 rounded-md bg-light-primary text-light-on-primary text-[12px] font-semibold leading-4 whitespace-nowrap shrink-0 min-h-[38px]"
          >
            Contact Us
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Expandable Mobile Menu */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden px-4 py-4 bg-light-surface-container-lowest border-t border-light-outline-variant flex flex-col gap-1"
        >
          <button
            type="button"
            onClick={() => handleNavClick({ page: 'about' })}
            className={`py-2.5 text-left text-[15px] font-semibold min-h-[44px] ${
              route.page === 'about'
                ? 'text-light-secondary'
                : 'text-light-on-surface'
            }`}
          >
            About Us
          </button>

          <button
            type="button"
            aria-expanded={mobileServicesOpen}
            onClick={() => setMobileServicesOpen((prev) => !prev)}
            className="py-2.5 flex items-center justify-between text-[15px] font-semibold text-light-on-surface text-left min-h-[44px]"
          >
            <span>Services</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-150 ${
                mobileServicesOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileServicesOpen && (
            <div className="pl-4 flex flex-col border-l border-light-outline-variant mb-1">
              {SERVICES.map((svc) => {
                const isActive =
                  route.page === 'service' && route.slug === svc.slug;
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() =>
                      handleNavClick({ page: 'service', slug: svc.slug })
                    }
                    className={`py-2.5 text-left text-[14px] min-h-[42px] ${
                      isActive
                        ? 'text-light-secondary font-semibold'
                        : 'text-light-on-surface-variant'
                    }`}
                  >
                    {svc.shortTitle}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={handleCtaClick}
            className="py-2.5 text-left text-[15px] font-semibold text-light-secondary min-h-[44px]"
          >
            {ctaLabel}
          </button>
        </nav>
      )}
    </header>
  );
}
