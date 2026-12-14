import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../../data/profile.js';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('#home');

  // Track which portfolio section is currently in view to highlight the active nav link
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Close the mobile navigation drawer on Escape or when resizing to desktop width
  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMenuOpen]);

  function handleNavClick(href) {
    setActiveSection(href);
    setIsMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand monogram + name */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          className="flex shrink-0 items-center gap-3 whitespace-nowrap text-ink transition-colors hover:text-accent"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/40 bg-surface font-mono text-xs font-semibold tracking-wider text-accent">
            {PROFILE.initials}
          </span>
          <span className="font-display text-sm font-semibold tracking-tight sm:text-base">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop navigation links (lg+ so 768px tablet stays spacious without wrapping) */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                aria-current={isActive ? 'location' : undefined}
                className={`whitespace-nowrap text-sm font-medium transition-colors ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Resume CTA + Mobile/Tablet Menu Toggle */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PROFILE.resumeUrl}
            download={PROFILE.resumeFilename}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-accent/50 bg-surface px-3.5 py-2 text-xs font-medium text-accent transition-colors hover:bg-accent hover:text-canvas sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition-colors hover:border-accent/50 hover:text-accent lg:hidden"
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet navigation drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-line bg-surface px-4 py-4 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => handleNavClick(link.href)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-card text-accent'
                        : 'text-muted hover:bg-card hover:text-ink'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 border-t border-line pt-4">
            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFilename}
              onClick={() => setIsMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-canvas transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
