import { IMAGES } from '../config/images';
import type { TranslationContent } from '../i18n/translations';
import { SmartImage } from './SmartImage';
import { Smartphone } from 'lucide-react';

interface HeroSectionProps {
  t: TranslationContent['hero'];
}

export function HeroSection({ t }: HeroSectionProps) {
  return (
    <section
      id="inicio"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 lg:pt-32 lg:pb-16 overflow-hidden"
    >
      {/* Fondo artístico del castillo mágico bajo la luna con degradado para legibilidad */}
      <div className="absolute inset-0 z-0">
        {IMAGES.heroBg ? (
          <img
            src={IMAGES.heroBg}
            alt={t.heroBgAlt}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
        ) : (
          <div className="w-full h-full bg-[#15132a] starfall-starfield" />
        )}
        {/* Scrim multicapa: oscuro a la izquierda y abajo para contraste AAA */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f0e1c]/92 via-[#0f0e1c]/62 to-[#0f0e1c]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e1c] via-transparent to-[#0f0e1c]/55" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Izquierda: tarjeta oscura protagonista */}
          <div className="lg:col-span-7 xl:col-span-8">
            <div className="bg-[#111022]/86 backdrop-blur-md border border-[#e5b85c]/22 rounded-2xl p-6 sm:p-9 lg:p-11">
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#e5b85c]">
                {t.eyebrow}
              </p>

              <p className="mt-4 font-display text-xl sm:text-2xl tracking-[0.16em] text-[#e5b85c]">
                STARFALL
              </p>

              <h1
                className="mt-3 font-display font-bold text-[#eceaf6] tracking-[0.02em] leading-[1.12] [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.95rem, 3.8vw, 3.35rem)' }}
              >
                <span className="block">{t.titleLine1}</span>
                <span className="block mt-1">{t.titleLine2}</span>
              </h1>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#cfcce0] max-w-2xl">
                {t.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
                <a
                  href="#beta"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm sm:text-base font-bold text-[#0b1510] bg-[#2ea673] hover:bg-[#38bb84] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1e6]"
                >
                  {t.ctaPrimary}
                </a>
                <a
                  href="#misterio"
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-lg text-sm sm:text-base font-semibold text-[#e5b85c] border border-[#e5b85c]/65 bg-[#19172e]/70 hover:bg-[#221f3d] hover:border-[#e5b85c] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5b85c]"
                >
                  {t.ctaSecondary}
                </a>
              </div>
            </div>
          </div>

          {/* Derecha: mockup de teléfono vertical sin distorsión */}
          <div className="lg:col-span-5 xl:col-span-4 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[270px] sm:max-w-[295px]">
              {/* Halo sutil púrpura y cian detrás del teléfono */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-[3rem] bg-gradient-to-b from-[#9d7bf2]/20 via-[#5ce1e6]/10 to-[#e5b85c]/15 blur-2xl"
              />

              {/* Marco del smartphone */}
              <div className="relative rounded-[2.6rem] p-2.5 bg-[#0b0a16] border-[2px] border-[#e5b85c]/40 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                {/* Pantalla vertical 9:19 sin recortar el HUD superior */}
                <div className="aspect-[9/19.2] w-full rounded-[2rem] overflow-hidden bg-[#19172e]">
                  <SmartImage
                    src={IMAGES.phoneMockup}
                    alt={t.phoneAlt}
                    configKey="IMAGES.phoneMockup"
                    placeholderTitle={t.phoneAlt}
                    placeholderSub="9:19 · 1080×2340 px"
                    icon={<Smartphone className="w-8 h-8" />}
                    className="w-full h-full rounded-[2rem]"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pie sutil inferior del Hero (réplica de la barra inferior de la captura) */}
        <div className="mt-10 bg-[#121124]/88 backdrop-blur-md border border-[#e5b85c]/18 rounded-xl px-5 py-3.5 sm:px-7">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1.5 text-xs sm:text-sm font-medium text-[#eceaf6]/90">
            <span>{t.footerItems[0]}</span>
            <span className="text-[#e5b85c]" aria-hidden="true">
              ·
            </span>
            <span>{t.footerItems[1]}</span>
            <span className="text-[#e5b85c]" aria-hidden="true">
              ·
            </span>
            <span className="text-[#a6a1c2]">{t.footerItems[2]}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
