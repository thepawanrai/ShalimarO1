import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../shared/projectsData.ts';
import { buildWhatsAppUrl, trackPhoneClick, trackWhatsAppClick } from '../utils/contactLinks.ts';

interface HeaderProps {
  onEnquireClick?: (projectName?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Overview', target: '#about-oneworld' },
  { label: 'Projects', target: '#projects' },
  { label: 'Gallery', target: '#gallery' },
  { label: 'Amenities', target: '#amenities' },
  { label: 'Floor Plans', target: '#floor-plans' },
  { label: 'Finder', route: '/finder' },
  { label: 'Contact', route: '/contact' },
];

export function Header({ onEnquireClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isOverlayHero = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const useTransparent = isOverlayHero && !scrolled && !mobileOpen;

  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileOpen(false);
    if (item.route) {
      navigate(item.route);
      return;
    }
    const hash = item.target!;
    if (location.pathname !== '/') {
      navigate('/' + hash);
      return;
    }
    const id = hash.replace('#', '');
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEnquire = () => {
    setMobileOpen(false);
    if (onEnquireClick) {
      onEnquireClick();
      return;
    }
    navigate('/contact');
  };

  return (
    <header
      className={`z-40 w-full transition-all duration-300 ${
        isOverlayHero ? 'fixed top-0 inset-x-0' : 'sticky top-0'
      } ${
        useTransparent
          ? 'bg-gradient-to-b from-black/75 via-black/45 to-transparent text-white py-3.5'
          : 'bg-[#010101]/95 backdrop-blur-md text-white border-b border-[#BB9632]/25 shadow-sm py-2.5'
      }`}
    >
      <div className="mx-auto flex h-[54px] max-w-[1380px] items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
        {/* Zone 1: Official Shalimar OneWorld Emblem */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="flex items-center gap-3 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BB9632]"
          aria-label="Shalimar OneWorld Home"
        >
          <img
            src={BRAND_INFO.logos.light}
            alt="Shalimar OneWorld"
            className="h-10 sm:h-11 w-auto object-contain"
          />
        </Link>

        {/* Zone 2: Single-line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden xl:flex items-center gap-6 text-[13px] font-medium"
        >
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item)}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent text-white/90 hover:text-[#BB9632] hover:border-[#BB9632] transition-colors duration-150"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Capsule Phone Button & Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href={BRAND_INFO.phoneHref}
            onClick={() => trackPhoneClick('header')}
            className="hidden md:inline-flex items-center gap-2 px-5 py-2 text-xs sm:text-[13px] font-semibold rounded-full border border-white/75 text-white hover:bg-white hover:text-[#010101] transition-colors duration-200 whitespace-nowrap shrink-0 tabular-nums"
            aria-label={`Call ${BRAND_INFO.phoneDisplay}`}
          >
            <Phone className="w-3.5 h-3.5 text-[#BB9632]" aria-hidden="true" />
            <span>{BRAND_INFO.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={handleEnquire}
            className="hidden md:inline-flex items-center justify-center px-5 py-2 text-xs sm:text-[13px] font-semibold tracking-wider uppercase text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Enquire Now
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/35 text-white hover:bg-white/10 transition-colors"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#BB9632]/25 bg-[#010101] text-white px-4 py-4 sm:px-6 shadow-xl">
          <nav aria-label="Mobile Navigation" className="grid gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNavClick(item)}
                className="w-full text-left px-3 py-2.5 text-sm font-medium text-white/90 hover:text-[#BB9632] hover:bg-white/5 rounded-md transition-colors"
              >
                {item.label}
              </button>
            ))}
            <Link
              to="/compare"
              onClick={() => setMobileOpen(false)}
              className="w-full text-left px-3 py-2.5 text-sm font-medium text-white/90 hover:text-[#BB9632] hover:bg-white/5 rounded-md transition-colors"
            >
              Compare Projects
            </Link>
          </nav>
          <div className="mt-4 pt-4 border-t border-white/15 flex flex-wrap gap-2.5">
            <a
              href={BRAND_INFO.phoneHref}
              onClick={() => trackPhoneClick('mobile_drawer')}
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white border border-white/60 rounded-full"
            >
              <Phone className="w-4 h-4 text-[#BB9632]" aria-hidden="true" />
              <span>{BRAND_INFO.phoneDisplay}</span>
            </a>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('mobile_drawer')}
              className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#BB9632] rounded-full"
            >
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
