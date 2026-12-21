import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES } from '../config/images';
import type { Language, TranslationContent } from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent['nav'];
}

export function Navbar({ lang, onChangeLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { href: '#misterio', label: t.mystery },
    { href: '#juego', label: t.game },
    { href: '#criaturas', label: t.creatures },
    { href: '#personajes', label: t.characters },
    { href: '#beta', label: t.beta },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-[#0f0e1c]/92 backdrop-blur-md border-b border-[#e5b85c]/15">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zona izquierda: icono cuadrado + STARFALL */}
        <a
          href="#inicio"
          className="flex items-center gap-3 shrink-0 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5b85c] rounded-md"
        >
          <span className="w-9 h-9 rounded-lg overflow-hidden border border-[#e5b85c]/45 bg-[#19172e] shrink-0 block">
            {IMAGES.logo ? (
              <img
                src={IMAGES.logo}
                alt="Starfall"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <span className="w-full h-full flex items-center justify-center font-display text-sm font-bold text-[#e5b85c]">
                S
              </span>
            )}
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-[#e5b85c] group-hover:text-[#f2cf7e] transition-colors whitespace-nowrap">
            STARFALL
          </span>
        </a>

        {/* Zona central: enlaces de navegación */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#a6a1c2]"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#eceaf6] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#e5b85c] hover:after:w-full after:transition-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5b85c] rounded-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona derecha: CTA esmeralda + selector ES / EN */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#beta"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold text-[#0b1510] bg-[#2ea673] hover:bg-[#38bb84] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1e6]"
          >
            {t.joinBeta}
          </a>

          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center p-0.5 rounded-lg bg-[#19172e] border border-[#e5b85c]/25 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeLang('es')}
              aria-pressed={lang === 'es'}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e5b85c] ${
                lang === 'es'
                  ? 'bg-[#e5b85c] text-[#0f0e1c]'
                  : 'text-[#a6a1c2] hover:text-[#eceaf6]'
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e5b85c] ${
                lang === 'en'
                  ? 'bg-[#e5b85c] text-[#0f0e1c]'
                  : 'text-[#a6a1c2] hover:text-[#eceaf6]'
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#19172e] border border-[#e5b85c]/20 text-[#eceaf6] hover:border-[#e5b85c]/50 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#141226]/98 backdrop-blur-lg border-b border-[#e5b85c]/20 px-5 py-5">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-lg text-base font-medium text-[#eceaf6] hover:bg-[#221f3d] hover:text-[#e5b85c] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#beta"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center py-3 px-4 rounded-lg text-sm font-bold text-[#0b1510] bg-[#2ea673] hover:bg-[#38bb84] transition-colors"
            >
              {t.joinBeta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
