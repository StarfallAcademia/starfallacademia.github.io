import { useEffect, useState } from 'react';
import { Map as MapIcon, Maximize2, Sparkles, X } from 'lucide-react';
import { IMAGES } from '../config/images';
import type { TranslationContent } from '../i18n/translations';
import { SmartImage } from './SmartImage';

interface MysterySectionProps {
  t: TranslationContent['mystery'];
}

interface LightboxItem {
  src: string;
  title: string;
  subtitle: string;
}

export function MysterySection({ t }: MysterySectionProps) {
  const [selectedWingIdx, setSelectedWingIdx] = useState(0);
  const [lightbox, setLightbox] = useState<LightboxItem | null>(null);
  const activeWing = t.wings[selectedWingIdx] ?? t.wings[0];

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  return (
    <section id="misterio" className="py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Bloque principal 01 / EL MISTERIO con ilustración narrativa de Mortimer y Onyx */}
        <div className="bg-[#19172e] border border-[#e5b85c]/20 rounded-2xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.2em] text-[#e5b85c]">
                {t.kicker}
              </p>

              <h2
                className="mt-3 font-display font-bold text-[#e5b85c] leading-tight [text-wrap:balance]"
                style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
              >
                {t.title}
              </h2>

              <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#eceaf6]/90">
                {t.lead}
              </p>

              {/* Tres ejes narrativos con emblemas oficiales de Starfall */}
              <div className="mt-8 pt-7 border-t border-[#e5b85c]/15 space-y-5">
                {t.pillars.map((pillar, idx) => {
                  const pillarIcons = [
                    IMAGES.mysteryIcons.cataclysm,
                    IMAGES.mysteryIcons.eighthFounder,
                    IMAGES.mysteryIcons.cluesBoard,
                  ];
                  const iconSrc = pillarIcons[idx];
                  return (
                    <div key={pillar.title} className="flex items-start gap-4">
                      <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-full overflow-hidden border border-[#e5b85c]/35 bg-[#111528] shadow-[0_0_20px_rgba(92,225,230,0.12)] flex items-center justify-center">
                        <img
                          src={iconSrc}
                          alt={pillar.title}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover scale-[1.06]"
                        />
                      </div>
                      <div className="pt-0.5">
                        <p className="text-[11px] font-semibold tracking-[0.18em] text-[#9d7bf2] tabular-nums">
                          0{idx + 1}
                        </p>
                        <h3 className="mt-0.5 font-display text-base sm:text-lg font-bold text-[#eceaf6] leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#a6a1c2]">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Escena narrativa real: Onyx ante el retrato de plata de Mortimer */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <figure className="w-full max-w-[360px]">
                <div className="relative aspect-[9/14] w-full rounded-2xl overflow-hidden border border-[#e5b85c]/30 bg-[#111022] shadow-[0_18px_45px_rgba(0,0,0,0.5)]">
                  <SmartImage
                    src={IMAGES.story.introPortrait}
                    alt={t.introArtCaption}
                    configKey="IMAGES.story.introPortrait"
                    placeholderTitle={t.introArtCaption}
                    icon={<Sparkles className="w-6 h-6" />}
                    className="w-full h-full rounded-2xl"
                    imgClassName="w-full h-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0f0e1c]/90 via-[#0f0e1c]/45 to-transparent" />
                  <figcaption className="absolute bottom-3 left-3.5 right-14 text-xs font-semibold text-[#eceaf6]/95 leading-snug">
                    {t.introArtCaption}
                  </figcaption>
                  {IMAGES.story.introPortrait && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: IMAGES.story.introPortrait,
                          title: t.title,
                          subtitle: t.introArtCaption,
                        })
                      }
                      aria-label={t.introZoomLabel}
                      className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </figure>
            </div>
          </div>

          {/* Separador ornamental dorado con cristal cian */}
          <div
            aria-hidden="true"
            className="my-5 w-full max-w-xl mx-auto h-16 sm:h-20 overflow-hidden flex items-center justify-center pointer-events-none select-none"
          >
            <img
              src={IMAGES.mysteryIcons.ornamentDivider}
              alt=""
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain mix-blend-lighten contrast-125 brightness-95 [mask-image:radial-gradient(ellipse_75%_55%_at_center,black_42%,transparent_96%)]"
            />
          </div>

          {/* Resumen del tablero de investigación de 39 Pistas con carta sellada */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 max-w-2xl">
              <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-xl overflow-hidden border border-[#e5b85c]/30 bg-[#111528] shadow-[0_0_24px_rgba(229,184,92,0.12)] flex items-center justify-center">
                <img
                  src={IMAGES.mysteryIcons.dossierLetter}
                  alt={t.boardTitle}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover scale-[1.06]"
                />
              </div>
              <div>
                <p className="text-sm font-bold text-[#5ce1e6]">{t.boardTitle}</p>
                <p className="mt-1 text-sm text-[#a6a1c2] leading-relaxed">
                  {t.boardSubtitle}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#e5b85c] tabular-nums shrink-0">
              <span>{t.boardStats[0]}</span>
              <span className="text-[#a6a1c2]/50" aria-hidden="true">
                ·
              </span>
              <span>{t.boardStats[1]}</span>
              <span className="text-[#a6a1c2]/50" aria-hidden="true">
                ·
              </span>
              <span>{t.boardStats[2]}</span>
            </div>
          </div>
        </div>

        {/* Cinco Alas de la Academia + Mapa Vertical Completo */}
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#e5b85c]">
            {t.wingsKicker}
          </p>
          <h3
            className="mt-2.5 font-display font-bold text-[#e5b85c] leading-tight [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.45rem, 2.5vw, 2.15rem)' }}
          >
            {t.wingsTitle}
          </h3>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {t.wings.map((wing, index) => {
              const isSelected = index === selectedWingIdx;
              const wingSrc = IMAGES.wings[wing.key];
              return (
                <button
                  key={wing.numeral}
                  type="button"
                  onClick={() => setSelectedWingIdx(index)}
                  aria-pressed={isSelected}
                  className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5b85c] ${
                    isSelected
                      ? 'bg-[#221f3d] border-[#e5b85c]/65'
                      : 'bg-[#19172e] border-[#e5b85c]/15 hover:border-[#9d7bf2]/45 hover:bg-[#1e1b37]'
                  }`}
                >
                  <div className="aspect-video w-full mb-3">
                    <SmartImage
                      src={wingSrc}
                      alt={`${wing.numeral} · ${wing.title}`}
                      configKey={`IMAGES.wings.${wing.key}`}
                      placeholderTitle={`Ala ${wing.numeral}`}
                      icon={<Sparkles className="w-4 h-4" />}
                      className="w-full h-full rounded-lg"
                    />
                  </div>
                  <span className="font-display text-lg font-bold text-[#e5b85c] block">
                    {wing.numeral}
                  </span>
                  <span className="mt-1 block text-sm sm:text-[15px] font-bold text-[#eceaf6] leading-snug">
                    {wing.title}
                  </span>
                  <span className="mt-1 block text-xs text-[#a6a1c2]">
                    {wing.roomsLabel}
                  </span>
                  {wing.highlight && (
                    <span className="mt-2 block text-xs font-semibold text-[#9d7bf2]">
                      {wing.highlight}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Vista combinada: Mapa vertical de la academia + Ala seleccionada en grande */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Tarjeta del Mapa Vertical de Starfall */}
            <div className="lg:col-span-4 bg-[#19172e] border border-[#9d7bf2]/28 rounded-2xl p-4 sm:p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-[#5ce1e6] mb-3">
                  <MapIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <p className="text-xs font-semibold tracking-[0.14em]">
                    {t.mapTitle}
                  </p>
                </div>

                <div className="relative aspect-[9/14] w-full rounded-xl overflow-hidden border border-[#e5b85c]/25 bg-[#111022]">
                  <SmartImage
                    src={IMAGES.story.academyMap}
                    alt={t.mapTitle}
                    configKey="IMAGES.story.academyMap"
                    placeholderTitle={t.mapTitle}
                    icon={<MapIcon className="w-6 h-6" />}
                    className="w-full h-full rounded-xl"
                    imgClassName="w-full h-full object-cover object-center"
                  />
                  {IMAGES.story.academyMap && (
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: IMAGES.story.academyMap,
                          title: t.mapTitle,
                          subtitle: t.mapCaption,
                        })
                      }
                      aria-label={t.mapZoomLabel}
                      className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <p className="mt-3 text-xs text-[#a6a1c2] leading-relaxed">
                {t.mapCaption}
              </p>
            </div>

            {/* Vista panorámica ampliada del Ala seleccionada */}
            <div className="lg:col-span-8 bg-[#19172e] border border-[#e5b85c]/22 rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-5">
              <div className="relative aspect-video w-full rounded-xl overflow-hidden border border-[#e5b85c]/25 bg-[#111022]">
                <SmartImage
                  src={IMAGES.wings[activeWing.key]}
                  alt={`${activeWing.numeral} · ${activeWing.title}`}
                  configKey={`IMAGES.wings.${activeWing.key}`}
                  placeholderTitle={`${activeWing.numeral} · ${activeWing.title}`}
                  icon={<Sparkles className="w-6 h-6" />}
                  className="w-full h-full rounded-xl"
                />
                {IMAGES.wings[activeWing.key] && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: IMAGES.wings[activeWing.key],
                        title: `${activeWing.numeral} · ${activeWing.title}`,
                        subtitle: activeWing.summary,
                      })
                    }
                    aria-label={t.introZoomLabel}
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.16em] text-[#5ce1e6]">
                  {activeWing.roomsLabel}
                </p>
                <h4 className="font-display text-xl sm:text-2xl font-bold text-[#e5b85c] leading-snug">
                  {activeWing.numeral} · {activeWing.title}
                </h4>
                <p className="text-sm sm:text-[15px] text-[#cfcce0] leading-relaxed">
                  {activeWing.summary}
                </p>
                {activeWing.highlight && (
                  <p className="pt-1 text-xs sm:text-sm font-semibold text-[#9d7bf2]">
                    {activeWing.highlight}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox para inspeccionar el Mapa, la escena de Mortimer o las Alas a pantalla completa */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-[#0f0e1c]/92 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#19172e] border border-[#e5b85c]/30 rounded-2xl p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <h4 className="font-display text-lg font-bold text-[#e5b85c]">
                  {lightbox.title}
                </h4>
                <p className="text-sm text-[#a6a1c2]">{lightbox.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label={t.closeModal}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#221f3d] text-[#eceaf6] hover:text-[#e5b85c] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="rounded-xl overflow-hidden bg-[#0f0e1c] max-h-[75vh] flex items-center justify-center">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
