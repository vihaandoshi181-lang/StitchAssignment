import { Camera, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import type { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer id="contact" className="border-t border-outline-variant bg-surface-container-low">
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 flex flex-col gap-3">
          <span className="font-headline font-semibold text-2xl text-on-surface">
            Thee Fruit Corner
          </span>
          <p className="font-body text-base text-on-surface-variant">Freshness, made easy.</p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Explore
          </h3>
          <nav aria-label="Footer" className="flex flex-col items-start gap-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-body text-sm text-on-surface hover:text-primary cursor-pointer transition-colors"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('menu')}
              className="font-body text-sm text-on-surface hover:text-primary cursor-pointer transition-colors"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'about')}
              className="font-body text-sm text-on-surface hover:text-primary cursor-pointer transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'values')}
              className="font-body text-sm text-on-surface hover:text-primary cursor-pointer transition-colors"
            >
              Our Values
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home', 'contact')}
              className="font-body text-sm text-on-surface hover:text-primary cursor-pointer transition-colors"
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <h3 className="font-label text-xs font-semibold uppercase tracking-wider text-on-surface-variant">
            Contact
          </h3>
          <ul className="flex flex-col gap-2.5 font-body text-sm text-on-surface">
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <a href="tel:+919820451120" className="hover:text-primary transition-colors">
                +91 98204 51120
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>WhatsApp Orders: +91 98204 51120</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <a
                href="mailto:hello@theefruitcorner.com"
                className="hover:text-primary transition-colors"
              >
                hello@theefruitcorner.com
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Camera className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>@theefruitcorner</span>
            </li>
            <li className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span>Bandra West, Mumbai</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-outline-variant/60">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-body text-sm text-on-surface-variant">
          <span>© 2026 Thee Fruit Corner. All rights reserved.</span>
          <span>Prepared fresh daily.</span>
        </div>
      </div>
    </footer>
  );
}
