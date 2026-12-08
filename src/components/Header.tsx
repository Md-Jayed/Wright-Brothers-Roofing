import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { COMPANY_INFO, NAVIGATION, NavGroup } from '../data/siteData';

export function Header() {
  const location = useLocation();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpenDropdown(null);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const isGroupActive = (group: NavGroup): boolean => {
    if (group.to) {
      return location.pathname === group.to;
    }
    if (group.items) {
      return group.items.some((item) => location.pathname === item.to);
    }
    return false;
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-[0_1px_12px_rgba(11,31,58,0.05)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-6 h-16 lg:h-20">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27] rounded-md"
            aria-label="Wright Brothers Roofing Home"
          >
            <img
              src={COMPANY_INFO.logoSrc}
              alt={COMPANY_INFO.logoAlt}
              className="h-11 sm:h-12 lg:h-14 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
            {NAVIGATION.map((group) => {
              const active = isGroupActive(group);
              if (group.to && !group.items) {
                return (
                  <Link
                    key={group.label}
                    to={group.to}
                    className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                      active
                        ? 'text-[#D96B27]'
                        : 'text-[#0B1F3A] hover:text-[#D96B27]'
                    }`}
                  >
                    {group.label}
                    {active && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#D96B27] rounded-full"
                      />
                    )}
                  </Link>
                );
              }

              const isOpen = openDropdown === group.label;
              const isWide = group.label === 'Types of Roofs';

              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(group.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="menu"
                    onClick={() => setOpenDropdown(isOpen ? null : group.label)}
                    className={`flex items-center gap-1 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27] rounded ${
                      active || isOpen
                        ? 'text-[#D96B27]'
                        : 'text-[#0B1F3A] hover:text-[#D96B27]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && group.items && (
                    <div
                      role="menu"
                      className={`absolute left-0 top-full pt-2 z-50 ${
                        isWide ? 'w-[540px]' : 'w-72'
                      }`}
                    >
                      <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2.5">
                        <div className={isWide ? 'grid grid-cols-2 gap-1' : 'flex flex-col gap-0.5'}>
                          {group.items.map((item) => {
                            const itemActive = location.pathname === item.to;
                            return (
                              <Link
                                key={item.to}
                                to={item.to}
                                role="menuitem"
                                onClick={() => setOpenDropdown(null)}
                                className={`block px-3.5 py-2.5 rounded-lg text-sm transition-colors duration-150 ${
                                  itemActive
                                    ? 'bg-[#0B1F3A] text-white font-medium'
                                    : 'text-[#253247] hover:bg-[#F5F7FA] hover:text-[#0B1F3A]'
                                }`}
                              >
                                {item.label}
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <a
              href={COMPANY_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#D96B27] whitespace-nowrap shrink-0 transition-colors tabular-nums"
            >
              <Phone className="w-4 h-4 text-[#D96B27]" />
              <span>{COMPANY_INFO.primaryPhone}</span>
            </a>
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D96B27]"
            >
              Request an Estimate
            </Link>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <a
              href={COMPANY_INFO.primaryPhoneHref}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#F5F7FA] text-[#0B1F3A] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 hover:bg-slate-200/70 transition-colors min-h-[40px]"
              aria-label={`Call ${COMPANY_INFO.primaryPhone}`}
            >
              <Phone className="w-4 h-4 text-[#D96B27]" />
              <span className="hidden sm:inline tabular-nums">{COMPANY_INFO.primaryPhone}</span>
              <span className="sm:hidden">Call</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#0B1F3A] hover:bg-[#F5F7FA] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D96B27]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-slate-200 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto shadow-xl">
          <nav className="max-w-7xl mx-auto px-4 py-4 space-y-1" aria-label="Mobile Navigation">
            {NAVIGATION.map((group) => {
              if (group.to && !group.items) {
                const active = location.pathname === group.to;
                return (
                  <Link
                    key={group.label}
                    to={group.to}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-3 py-3 rounded-lg text-base font-medium ${
                      active ? 'bg-[#0B1F3A] text-white' : 'text-[#0B1F3A] hover:bg-[#F5F7FA]'
                    }`}
                  >
                    {group.label}
                  </Link>
                );
              }

              const expanded = mobileExpanded === group.label;
              return (
                <div key={group.label} className="border-b border-slate-100 last:border-b-0 pb-1">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileExpanded(expanded ? null : group.label)}
                    className="w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium text-[#0B1F3A] hover:bg-[#F5F7FA]"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-150 ${
                        expanded ? 'rotate-180 text-[#D96B27]' : ''
                      }`}
                    />
                  </button>
                  {expanded && group.items && (
                    <div className="pl-3 pb-2 space-y-1">
                      {group.items.map((item) => {
                        const active = location.pathname === item.to;
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className={`block px-3 py-2.5 rounded-lg text-sm ${
                              active
                                ? 'bg-[#0B1F3A] text-white font-medium'
                                : 'text-[#253247] hover:bg-[#F5F7FA]'
                            }`}
                          >
                            {item.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-4 mt-4 border-t border-slate-200 space-y-3">
              <div className="flex flex-wrap gap-3 text-sm font-semibold text-[#0B1F3A] px-2">
                <a href={COMPANY_INFO.primaryPhoneHref} className="inline-flex items-center gap-1.5 hover:text-[#D96B27] tabular-nums">
                  <Phone className="w-4 h-4 text-[#D96B27]" />
                  {COMPANY_INFO.primaryPhone}
                </a>
                <span className="text-slate-300">|</span>
                <a href={COMPANY_INFO.secondaryPhoneHref} className="hover:text-[#D96B27] tabular-nums">
                  {COMPANY_INFO.secondaryPhone}
                </a>
              </div>
              <Link
                to="/contact-us"
                onClick={() => setMobileOpen(false)}
                className="block w-full text-center px-5 py-3 rounded-lg bg-[#D96B27] hover:bg-[#C25A1B] text-white font-semibold"
              >
                Request an Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
