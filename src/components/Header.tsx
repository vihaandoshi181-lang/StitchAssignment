import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import type { PageRoute } from '../types';

interface HeaderProps {
  route: PageRoute;
  cartCount: number;
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenCart: () => void;
}

export function Header({ route, cartCount, onNavigate, onOpenCart }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [route]);

  const handleNav = (targetRoute: PageRoute, hash?: string) => {
    setMobileOpen(false);
    onNavigate(targetRoute, hash);
  };

  return (
    <header
      id="site-header"
      className="sticky top-0 z-40 bg-surface/95 backdrop-blur-sm border-b border-outline-variant transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 grid grid-cols-3 items-center gap-4">
        {/* Left Navigation */}
        <div className="flex items-center">
          <button
            id="mobile-menu-btn"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-container-low text-on-surface border border-outline-variant cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => handleNav('home')}
              aria-current={route === 'home' ? 'page' : undefined}
              className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                route === 'home'
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('menu')}
              aria-current={route === 'menu' ? 'page' : undefined}
              className={`font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 ${
                route === 'menu'
                  ? 'text-primary'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              Our Menu
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'about')}
              className="font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors duration-200"
            >
              About Us
            </button>
          </nav>
        </div>

        {/* Center Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="justify-self-center font-headline font-semibold text-base sm:text-lg text-on-surface tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-sm"
        >
          Thee Fruit Corner
        </button>

        {/* Right Links & Primary Action */}
        <div className="justify-self-end flex items-center gap-4 lg:gap-5 shrink-0">
          <button
            type="button"
            onClick={() => handleNav('home', 'values')}
            className="hidden md:inline font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors duration-200"
          >
            Our Values
          </button>
          <button
            type="button"
            onClick={() => handleNav('home', 'contact')}
            className="hidden lg:inline font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer text-on-surface-variant hover:text-on-surface transition-colors duration-200"
          >
            Contact
          </button>
          {cartCount > 0 ? (
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open bag with ${cartCount} items`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-4 sm:px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">Bag ({cartCount})</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => handleNav('menu')}
              className="inline-flex items-center justify-center rounded-full bg-primary text-on-primary px-4 sm:px-5 py-2.5 font-label text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 hover:bg-primary-container focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Order Now
            </button>
          )}
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden border-t border-outline-variant bg-surface px-6 py-5"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={`text-left font-label text-sm font-semibold cursor-pointer ${
                route === 'home' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleNav('menu')}
              className={`text-left font-label text-sm font-semibold cursor-pointer ${
                route === 'menu' ? 'text-primary' : 'text-on-surface'
              }`}
            >
              Our Menu
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'about')}
              className="text-left font-label text-sm font-semibold text-on-surface cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'values')}
              className="text-left font-label text-sm font-semibold text-on-surface cursor-pointer"
            >
              Our Values
            </button>
            <button
              type="button"
              onClick={() => handleNav('home', 'contact')}
              className="text-left font-label text-sm font-semibold text-on-surface cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              className="mt-1 pt-3 border-t border-outline-variant/60 flex items-center gap-2 font-label text-sm font-semibold text-primary cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>View Bag ({cartCount})</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
