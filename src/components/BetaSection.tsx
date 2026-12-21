import { useState } from 'react';
import { Check, Copy, ExternalLink, Mail } from 'lucide-react';
import { BETA_LINKS, IMAGES } from '../config/images';
import type { TranslationContent } from '../i18n/translations';

interface BetaSectionProps {
  t: TranslationContent['beta'];
}

export function BetaSection({ t }: BetaSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BETA_LINKS.contactEmail);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="beta" className="py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-[#19172e] border border-[#e5b85c]/26 p-7 sm:p-10 lg:p-12">
          {/* Fondo mágico de la pantalla de carga de Starfall con veladura oscura para legibilidad */}
          {IMAGES.story.betaBackdrop && (
            <div className="pointer-events-none absolute inset-0 z-0">
              <img
                src={IMAGES.story.betaBackdrop}
                alt=""
                aria-hidden="true"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center opacity-28"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0f0e1c]/95 via-[#19172e]/88 to-[#0f0e1c]/92" />
            </div>
          )}

          <div className="relative z-10">
            {/* Cabecera con el reloj de arena mágico de 14 días a la derecha */}
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-[0.2em] text-[#e5b85c]">
                  {t.kicker}
                </p>

                <h2
                  className="mt-3 font-display font-bold text-[#e5b85c] leading-tight [text-wrap:balance]"
                  style={{ fontSize: 'clamp(1.65rem, 3vw, 2.55rem)' }}
                >
                  {t.title}
                </h2>

                <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#eceaf6]/90">
                  {t.subtitle}
                </p>

                <p className="mt-2.5 text-sm leading-relaxed text-[#a6a1c2]">
                  {t.durationNote}
                </p>
              </div>

              {/* Reloj de arena de 14 días */}
              {IMAGES.betaIcons.hourglass14d && (
                <div className="shrink-0 self-start md:self-center">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 lg:w-32 lg:h-32 rounded-2xl overflow-hidden border border-[#e5b85c]/40 bg-[#1c1a33] shadow-[0_12px_32px_rgba(0,0,0,0.5),0_0_24px_rgba(92,225,230,0.16)]">
                    <img
                      src={IMAGES.betaIcons.hourglass14d}
                      alt={t.bottomNotes[1]}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Dos pasos de acceso en Google Play Console */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Paso 1: Únete al grupo de testers */}
              <div className="rounded-xl bg-[#0f0e1c]/85 border border-[#e5b85c]/20 p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  {IMAGES.betaIcons.joinGroup && (
                    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-2xl overflow-hidden border border-[#e5b85c]/40 bg-[#242636] shadow-[0_8px_22px_rgba(0,0,0,0.45)]">
                      <img
                        src={IMAGES.betaIcons.joinGroup}
                        alt={t.step1Title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover scale-[1.12]"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#eceaf6]">
                      {t.step1Title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a6a1c2]">
                      {t.step1Description}
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href={BETA_LINKS.googleGroupUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold text-[#e5b85c] border border-[#e5b85c]/65 bg-[#19172e] hover:bg-[#221f3d] hover:border-[#e5b85c] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e5b85c]"
                  >
                    <span>{t.step1Cta}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Paso 2: Acepta la invitación y juega */}
              <div className="rounded-xl bg-[#0f0e1c]/85 border border-[#2ea673]/35 p-6 sm:p-7 flex flex-col justify-between">
                <div className="flex items-start gap-4">
                  {IMAGES.betaIcons.acceptPlay && (
                    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] shrink-0 rounded-full overflow-hidden border border-[#2ea673]/55 bg-[#242636] shadow-[0_8px_22px_rgba(0,0,0,0.45),0_0_18px_rgba(46,166,115,0.2)]">
                      <img
                        src={IMAGES.betaIcons.acceptPlay}
                        alt={t.step2Title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover scale-[1.08]"
                      />
                    </div>
                  )}
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#eceaf6]">
                      {t.step2Title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#a6a1c2]">
                      {t.step2Description}
                    </p>
                  </div>
                </div>
                <div className="mt-6">
                  <a
                    href={BETA_LINKS.googlePlayOptInUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-bold text-[#0b1510] bg-[#2ea673] hover:bg-[#38bb84] active:scale-[0.98] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5ce1e6]"
                  >
                    <span>{t.step2Cta}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bloque de contacto directo TripleK Studio con emblema/lacre */}
            <div className="mt-7 pt-7 border-t border-[#e5b85c]/15 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="flex items-center gap-4">
                {IMAGES.betaIcons.studioSeal && (
                  <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-full overflow-hidden border border-[#e5b85c]/45 bg-[#12172c] shadow-[0_6px_18px_rgba(0,0,0,0.45)]">
                    <img
                      src={IMAGES.betaIcons.studioSeal}
                      alt="TripleK Studio"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover scale-[1.12]"
                    />
                  </div>
                )}
                <div>
                  <p className="text-sm font-bold text-[#eceaf6]">{t.contactHeading}</p>
                  <p className="mt-1 text-sm text-[#a6a1c2] max-w-xl">
                    {t.contactDescription}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${BETA_LINKS.contactEmail}?subject=Starfall%20Android%20Closed%20Beta`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-[#eceaf6] bg-[#221f3d] border border-[#9d7bf2]/35 hover:border-[#9d7bf2] transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4 text-[#9d7bf2]" aria-hidden="true" />
                  <span>{BETA_LINKS.contactEmail}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold text-[#5ce1e6] bg-[#0f0e1c]/80 border border-[#5ce1e6]/30 hover:border-[#5ce1e6] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#2ea673]" aria-hidden="true" />
                      <span className="text-[#2ea673]">{t.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>{t.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Pie de notas sutiles */}
            <div className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#e5b85c]">
              <span>{t.bottomNotes[0]}</span>
              <span className="text-[#a6a1c2]/50" aria-hidden="true">
                ·
              </span>
              <span>{t.bottomNotes[1]}</span>
              <span className="text-[#a6a1c2]/50" aria-hidden="true">
                ·
              </span>
              <span>{t.bottomNotes[2]}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
