import { useEffect, useState } from 'react';
import {
  FlaskConical,
  Grid3x3,
  Layers,
  Moon,
  Sparkles,
  Image as ImageIcon,
  Maximize2,
  X,
} from 'lucide-react';
import { IMAGES } from '../config/images';
import type { TranslationContent } from '../i18n/translations';
import { SmartImage } from './SmartImage';

interface GameplaySectionProps {
  t: TranslationContent['game'];
}

interface LightboxState {
  src: string;
  title: string;
  subtitle: string;
}

export function GameplaySection({ t }: GameplaySectionProps) {
  const [roomViews, setRoomViews] = useState<
    Record<'vestibulo' | 'invernadero' | 'biblioteca', 'before' | 'after'>
  >({
    vestibulo: 'after',
    invernadero: 'after',
    biblioteca: 'after',
  });
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightbox]);

  const setRoomView = (
    room: 'vestibulo' | 'invernadero' | 'biblioteca',
    mode: 'before' | 'after',
  ) => {
    setRoomViews((prev) => ({ ...prev, [room]: mode }));
  };

  const rooms = [
    {
      id: 'vestibulo' as const,
      beforeSrc: IMAGES.gallery.vestibuloBefore,
      afterSrc: IMAGES.gallery.vestibuloAfter,
      beforeKey: 'IMAGES.gallery.vestibuloBefore',
      afterKey: 'IMAGES.gallery.vestibuloAfter',
      copy: t.galleryItems.vestibulo,
    },
    {
      id: 'invernadero' as const,
      beforeSrc: IMAGES.gallery.invernaderoBefore,
      afterSrc: IMAGES.gallery.invernaderoAfter,
      beforeKey: 'IMAGES.gallery.invernaderoBefore',
      afterKey: 'IMAGES.gallery.invernaderoAfter',
      copy: t.galleryItems.invernadero,
    },
    {
      id: 'biblioteca' as const,
      beforeSrc: IMAGES.gallery.bibliotecaBefore,
      afterSrc: IMAGES.gallery.bibliotecaAfter,
      beforeKey: 'IMAGES.gallery.bibliotecaBefore',
      afterKey: 'IMAGES.gallery.bibliotecaAfter',
      copy: t.galleryItems.biblioteca,
    },
  ];

  return (
    <section id="juego" className="py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera 02 / EL JUEGO */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#e5b85c]">
            {t.kicker}
          </p>
          <h2
            className="mt-3 font-display font-bold text-[#e5b85c] leading-tight [text-wrap:balance]"
            style={{ fontSize: 'clamp(1.65rem, 3vw, 2.5rem)' }}
          >
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#a6a1c2]">
            {t.subtitle}
          </p>
        </div>

        {/* Cuadrícula de características clave (réplica estilizada de la sección 02) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Tarjeta destacada: 4 Generadores Principales con arte sutil del caldero */}
          <div className="lg:col-span-7 relative overflow-hidden rounded-2xl border border-[#e5b85c]/22 bg-[#19172e] p-6 sm:p-8 flex flex-col justify-between">
            {IMAGES.featureCauldron && (
              <div className="pointer-events-none absolute inset-0 z-0">
                <img
                  src={IMAGES.featureCauldron}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center opacity-28"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-[#141226]/95 via-[#19172e]/88 to-[#19172e]/78" />
              </div>
            )}

            <div className="relative z-10">
              <Sparkles className="w-5 h-5 text-[#e5b85c]" aria-hidden="true" />
              <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#eceaf6]">
                {t.cards.mergeTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#cfcce0] max-w-xl">
                {t.cards.mergeDescription}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {t.cards.generators.map((gen, idx) => {
                  const genImages = [
                    IMAGES.generators.caldero,
                    IMAGES.generators.baul,
                    IMAGES.generators.astrolabio,
                    IMAGES.generators.telar,
                  ];
                  const genSrc = genImages[idx];
                  return (
                    <div
                      key={gen.name}
                      className="rounded-xl bg-[#0f0e1c]/80 backdrop-blur-sm border border-[#e5b85c]/18 p-4 flex flex-col justify-between"
                    >
                      <div>
                        {genSrc && (
                          <div className="aspect-video w-full mb-3 rounded-lg overflow-hidden border border-[#e5b85c]/22 bg-[#141226]">
                            <img
                              src={genSrc}
                              alt={gen.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <p className="text-xs font-semibold text-[#e5b85c] tabular-nums">
                          0{idx + 1} · {gen.name}
                        </p>
                        <p className="mt-1 text-[11px] font-semibold text-[#5ce1e6]">
                          {gen.chains}
                        </p>
                        <p className="mt-1.5 text-xs sm:text-sm text-[#a6a1c2] leading-relaxed">
                          {gen.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Columna derecha: 8 Cadenas de Fusión (con cofres reales) + Polvo Lunar (con bolsa real) */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="flex-1 rounded-2xl border border-[#e5b85c]/18 bg-[#19172e] p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <Layers className="w-5 h-5 text-[#9d7bf2]" aria-hidden="true" />
                <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#eceaf6]">
                  {t.cards.chainsTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#a6a1c2]">
                  {t.cards.chainsDescription}
                </p>

                {/* Cofres reales de recompensa: Energía y Gemas */}
                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-[#221f3d]/70 border border-[#e5b85c]/18 p-2.5 flex items-center gap-3">
                    <div className="w-14 h-14 shrink-0 rounded-lg isolate overflow-hidden border border-[#e5b85c]/35 bg-[radial-gradient(circle_at_50%_45%,#f7f2e7_0%,#e6ddc8_72%,#cdc0a5_100%)] p-1 flex items-center justify-center">
                      <img
                        src={IMAGES.resources.energyChest}
                        alt={t.cards.energyRewardLabel}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#e5b85c] leading-snug">
                      {t.cards.energyRewardLabel}
                    </span>
                  </div>

                  <div className="rounded-xl bg-[#221f3d]/70 border border-[#9d7bf2]/22 p-2.5 flex items-center gap-3">
                    <div className="w-14 h-14 shrink-0 rounded-lg isolate overflow-hidden border border-[#9d7bf2]/40 bg-[radial-gradient(circle_at_50%_45%,#f7f2e7_0%,#e6ddc8_72%,#cdc0a5_100%)] p-1 flex items-center justify-center">
                      <img
                        src={IMAGES.resources.gemChest}
                        alt={t.cards.gemRewardLabel}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain mix-blend-multiply"
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#5ce1e6] leading-snug">
                      {t.cards.gemRewardLabel}
                    </span>
                  </div>
                </div>
              </div>
              <p className="mt-5 pt-4 border-t border-[#e5b85c]/12 text-xs font-semibold text-[#e5b85c] tabular-nums">
                {t.cards.chainsMeta}
              </p>
            </div>

            <div className="flex-1 rounded-2xl border border-[#5ce1e6]/22 bg-[#19172e] p-6 sm:p-7 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Moon className="w-5 h-5 text-[#5ce1e6]" aria-hidden="true" />
                  <h3 className="mt-3 font-display text-lg sm:text-xl font-bold text-[#eceaf6]">
                    {t.cards.moonDustTitle}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#a6a1c2]">
                    {t.cards.moonDustDescription}
                  </p>
                </div>

                {/* Bolsa oficial de Polvo Lunar (PNG transparente con resplandor estelar) */}
                {IMAGES.resources.moonDustPouch && (
                  <div className="w-22 h-22 sm:w-24 sm:h-24 shrink-0 rounded-2xl bg-[radial-gradient(circle_at_50%_50%,rgba(92,225,230,0.18)_0%,rgba(15,14,28,0.4)_75%)] border border-[#5ce1e6]/25 p-2 flex items-center justify-center">
                    <img
                      src={IMAGES.resources.moonDustPouch}
                      alt={t.cards.moonDustPouchAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain drop-shadow-[0_0_14px_rgba(92,225,230,0.45)]"
                    />
                  </div>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-[#5ce1e6]/15 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-[#eceaf6]/85 tabular-nums">
                {t.cards.moonDustLevels.map((lvl) => (
                  <span key={lvl}>{lvl}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Tarjeta inferior de ancho completo: Minijuego Las Pociones de Garrick */}
          <div className="lg:col-span-12 rounded-2xl border border-[#9d7bf2]/25 bg-[#221f3d]/70 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2.5 text-[#9d7bf2]">
                <FlaskConical className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="text-xs font-semibold tracking-[0.14em] text-[#9d7bf2]">
                  {t.cards.garrickMeta}
                </span>
              </div>
              <h3 className="mt-2.5 font-display text-xl sm:text-2xl font-bold text-[#eceaf6]">
                {t.cards.garrickTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] leading-relaxed text-[#cfcce0]">
                {t.cards.garrickDescription}
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-1 text-xs font-semibold text-[#5ce1e6]">
                <span>{t.cards.garrickHighlights[0]}</span>
                <span className="text-[#a6a1c2]/50" aria-hidden="true">
                  ·
                </span>
                <span>{t.cards.garrickHighlights[1]}</span>
                <span className="text-[#a6a1c2]/50" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#e5b85c]">{t.cards.garrickHighlights[2]}</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-full max-w-[215px]">
                <div className="rounded-[1.8rem] p-2 bg-[#0b0a16] border border-[#e5b85c]/35 shadow-[0_14px_35px_rgba(0,0,0,0.5)]">
                  <div className="aspect-[9/19] w-full rounded-[1.35rem] overflow-hidden bg-[#141226]">
                    <SmartImage
                      src={IMAGES.gallery.garrickPotions}
                      alt={t.cards.garrickTitle}
                      configKey="IMAGES.gallery.garrickPotions"
                      placeholderTitle={t.cards.garrickImageTitle}
                      icon={<FlaskConical className="w-6 h-6" />}
                      hatched
                      className="w-full h-full rounded-[1.35rem]"
                      imgClassName="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                {IMAGES.gallery.garrickPotions && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: IMAGES.gallery.garrickPotions,
                        title: t.cards.garrickTitle,
                        subtitle: t.cards.garrickDescription,
                      })
                    }
                    aria-label={t.zoomLabel}
                    className="absolute bottom-3.5 right-3.5 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Galería Visual de Capturas Reales */}
        <div className="mt-16 pt-12 border-t border-[#e5b85c]/15">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div className="max-w-2xl">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#e5b85c]">
                {t.galleryTitle}
              </h3>
              <p className="mt-2 text-sm sm:text-[15px] text-[#a6a1c2] leading-relaxed">
                {t.gallerySubtitle}
              </p>
            </div>
            <p className="text-xs font-mono text-[#9d7bf2]">{t.placeholderHint}</p>
          </div>

          {/* Fila 1: Tableros jugables reales en marco vertical Android */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Captura 1: Tablero Merge-2 7×9 (móvil vertical) */}
            <article className="rounded-2xl bg-[#19172e] border border-[#e5b85c]/18 p-5 flex flex-col">
              <div className="relative h-[380px] sm:h-[420px] w-full rounded-xl bg-[#111022] starfall-starfield border border-[#e5b85c]/12 flex items-center justify-center p-4 overflow-hidden">
                <div className="h-full aspect-[9/19] rounded-[1.5rem] p-1.5 bg-[#0b0a16] border border-[#e5b85c]/35 shadow-[0_14px_32px_rgba(0,0,0,0.55)]">
                  <SmartImage
                    src={IMAGES.gallery.board7x9}
                    alt={t.galleryItems.board7x9.title}
                    configKey="IMAGES.gallery.board7x9"
                    placeholderTitle={t.galleryItems.board7x9.title}
                    placeholderSub={t.galleryItems.board7x9.aspectNote}
                    icon={<Grid3x3 className="w-7 h-7" />}
                    hatched
                    className="w-full h-full rounded-[1.15rem]"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                </div>
                {IMAGES.gallery.board7x9 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: IMAGES.gallery.board7x9,
                        title: t.galleryItems.board7x9.title,
                        subtitle: t.galleryItems.board7x9.subtitle,
                      })
                    }
                    aria-label={t.zoomLabel}
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="mt-4">
                <h4 className="font-display text-base sm:text-lg font-bold text-[#eceaf6]">
                  {t.galleryItems.board7x9.title}
                </h4>
                <p className="mt-1 text-sm text-[#a6a1c2] leading-relaxed">
                  {t.galleryItems.board7x9.subtitle}
                </p>
              </div>
            </article>

            {/* Captura 2: Santuario Especial 5×5 (móvil vertical) */}
            <article className="rounded-2xl bg-[#19172e] border border-[#e5b85c]/18 p-5 flex flex-col">
              <div className="relative h-[380px] sm:h-[420px] w-full rounded-xl bg-[#111022] starfall-starfield border border-[#e5b85c]/12 flex items-center justify-center p-4 overflow-hidden">
                <div className="h-full aspect-[9/19] rounded-[1.5rem] p-1.5 bg-[#0b0a16] border border-[#e5b85c]/35 shadow-[0_14px_32px_rgba(0,0,0,0.55)]">
                  <SmartImage
                    src={IMAGES.gallery.sanctuary5x5}
                    alt={t.galleryItems.sanctuary5x5.title}
                    configKey="IMAGES.gallery.sanctuary5x5"
                    placeholderTitle={t.galleryItems.sanctuary5x5.title}
                    placeholderSub={t.galleryItems.sanctuary5x5.aspectNote}
                    icon={<Moon className="w-7 h-7" />}
                    hatched
                    className="w-full h-full rounded-[1.15rem]"
                    imgClassName="w-full h-full object-cover object-top"
                  />
                </div>
                {IMAGES.gallery.sanctuary5x5 && (
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: IMAGES.gallery.sanctuary5x5,
                        title: t.galleryItems.sanctuary5x5.title,
                        subtitle: t.galleryItems.sanctuary5x5.subtitle,
                      })
                    }
                    aria-label={t.zoomLabel}
                    className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <div className="mt-4">
                <h4 className="font-display text-base sm:text-lg font-bold text-[#eceaf6]">
                  {t.galleryItems.sanctuary5x5.title}
                </h4>
                <p className="mt-1 text-sm text-[#a6a1c2] leading-relaxed">
                  {t.galleryItems.sanctuary5x5.subtitle}
                </p>
              </div>
            </article>
          </div>

          {/* Fila 2: Tres estancias verticales Antes / Después (Cap. 1, Cap. 2 y Cap. 3) */}
          <div className="mt-10 pt-8 border-t border-[#e5b85c]/12">
            <div className="max-w-2xl">
              <h4 className="font-display text-lg sm:text-xl font-bold text-[#eceaf6]">
                {t.roomsShowcaseTitle}
              </h4>
              <p className="mt-1.5 text-sm text-[#a6a1c2] leading-relaxed">
                {t.roomsShowcaseSubtitle}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {rooms.map((room) => {
                const mode = roomViews[room.id];
                const activeSrc = mode === 'before' ? room.beforeSrc : room.afterSrc;
                const activeNote =
                  mode === 'before' ? room.copy.beforeNote : room.copy.afterNote;
                const hasBothImages = Boolean(room.beforeSrc && room.afterSrc);

                return (
                  <article
                    key={room.id}
                    className="rounded-2xl bg-[#19172e] border border-[#e5b85c]/18 p-4 sm:p-5 flex flex-col"
                  >
                    {/* Marco vertical 9:16 íntegro para lucir vitrales, lámparas y alfombras sin recortes */}
                    <div className="relative aspect-[9/16] w-full rounded-xl overflow-hidden bg-[#111022] border border-[#e5b85c]/20">
                      {hasBothImages ? (
                        <>
                          <img
                            src={room.beforeSrc}
                            alt={`${room.copy.title} — ${t.beforeLabel}`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                              mode === 'before' ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                          <img
                            src={room.afterSrc}
                            alt={`${room.copy.title} — ${t.afterLabel}`}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                              mode === 'after' ? 'opacity-100' : 'opacity-0'
                            }`}
                          />
                        </>
                      ) : (
                        <SmartImage
                          src={activeSrc}
                          alt={`${room.copy.title} — ${
                            mode === 'before' ? t.beforeLabel : t.afterLabel
                          }`}
                          configKey={mode === 'before' ? room.beforeKey : room.afterKey}
                          placeholderTitle={`${room.copy.title} (${
                            mode === 'before' ? t.beforeLabel : t.afterLabel
                          })`}
                          placeholderSub={activeNote}
                          icon={<ImageIcon className="w-7 h-7" />}
                          hatched={mode === 'before'}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover"
                        />
                      )}

                      {/* Botón flotante para inspeccionar en lightbox a pantalla completa */}
                      {activeSrc && (
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              src: activeSrc,
                              title: `${room.copy.title} · ${
                                mode === 'before' ? t.beforeLabel : t.afterLabel
                              }`,
                              subtitle: `${activeNote} — ${room.copy.subtitle}`,
                            })
                          }
                          aria-label={t.zoomLabel}
                          className="absolute bottom-3 right-3 inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#0f0e1c]/90 border border-[#e5b85c]/45 text-[#e5b85c] hover:bg-[#221f3d] transition-colors cursor-pointer"
                        >
                          <Maximize2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    {/* Pie de tarjeta con selector interactivo Antes / Después */}
                    <div className="mt-4 flex flex-col flex-1 justify-between gap-3.5">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-xs font-semibold text-[#5ce1e6] tabular-nums">
                            {activeNote}
                          </p>
                          <div
                            role="group"
                            aria-label={room.copy.title}
                            className="inline-flex p-0.5 rounded-lg bg-[#0f0e1c] border border-[#e5b85c]/25 shrink-0"
                          >
                            <button
                              type="button"
                              onClick={() => setRoomView(room.id, 'before')}
                              aria-pressed={mode === 'before'}
                              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                                mode === 'before'
                                  ? 'bg-[#221f3d] text-[#e5b85c]'
                                  : 'text-[#a6a1c2] hover:text-[#eceaf6]'
                              }`}
                            >
                              {t.beforeLabel}
                            </button>
                            <button
                              type="button"
                              onClick={() => setRoomView(room.id, 'after')}
                              aria-pressed={mode === 'after'}
                              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                                mode === 'after'
                                  ? 'bg-[#2ea673] text-[#0b1510]'
                                  : 'text-[#a6a1c2] hover:text-[#eceaf6]'
                              }`}
                            >
                              {t.afterLabel}
                            </button>
                          </div>
                        </div>

                        <h5 className="mt-2 font-display text-base font-bold text-[#eceaf6] leading-snug">
                          {room.copy.title}
                        </h5>
                        <p className="mt-1 text-xs sm:text-sm text-[#a6a1c2] leading-relaxed">
                          {room.copy.subtitle}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Modal lightbox para inspeccionar capturas reales a tamaño completo */}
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
