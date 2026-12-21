import { ExternalLink } from 'lucide-react';
import { BETA_LINKS, IMAGES } from '../config/images';
import type { TranslationContent } from '../i18n/translations';

interface FooterProps {
  t: TranslationContent['footer'];
}

export function Footer({ t }: FooterProps) {
  return (
    <footer className="border-t border-[#e5b85c]/14 bg-[#0b0a16]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#a6a1c2]">
        <div className="flex items-center gap-3">
          {IMAGES.betaIcons.studioSeal && (
            <div className="w-8 h-8 shrink-0 rounded-full overflow-hidden border border-[#e5b85c]/40 bg-[#12172c]">
              <img
                src={IMAGES.betaIcons.studioSeal}
                alt="TripleK Studio"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover scale-[1.12]"
              />
            </div>
          )}
          <p>{t.copyright}</p>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-6">
          <a
            href="#misterio"
            className="hover:text-[#e5b85c] transition-colors whitespace-nowrap"
          >
            {t.links.mystery}
          </a>
          <a
            href="#beta"
            className="hover:text-[#e5b85c] transition-colors whitespace-nowrap"
          >
            {t.links.beta}
          </a>
          <a
            href={BETA_LINKS.privacyPolicyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#e5b85c] transition-colors whitespace-nowrap"
          >
            <span>{t.links.privacy}</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
