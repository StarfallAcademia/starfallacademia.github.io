import { Feather, Moon, Sparkles } from 'lucide-react';
import { IMAGES } from '../config/images';
import type { TranslationContent } from '../i18n/translations';
import { SmartImage } from './SmartImage';

interface CreaturesSectionProps {
  t: TranslationContent['creatures'];
}

export function CreaturesSection({ t }: CreaturesSectionProps) {
  return (
    <section id="criaturas" className="py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Cabecera 03 / CRIATURAS */}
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

        {/* Bloque 1: Los 8 Santuarios Especiales 5×5 (2 por cada Ala I–IV) */}
        <div className="rounded-2xl bg-[#19172e] border border-[#9d7bf2]/28 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-[0.15em] text-[#9d7bf2]">
                {t.sanctuaries.badge}
              </p>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#eceaf6]">
                {t.sanctuaries.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#a6a1c2]">
                {t.sanctuaries.description}
              </p>
            </div>
            <p className="text-xs font-semibold text-[#5ce1e6] tabular-nums shrink-0">
              {t.sanctuaries.meta}
            </p>
          </div>

          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.sanctuaries.items.map((item) => (
              <article
                key={item.key}
                className="group rounded-xl bg-[#221f3d]/75 border border-[#e5b85c]/18 hover:border-[#e5b85c]/45 transition-colors p-3.5 flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden rounded-lg border border-[#e5b85c]/20 bg-[#141226]">
                  <SmartImage
                    src={IMAGES.creatures[item.key]}
                    alt={`${item.name} — ${item.scientific}`}
                    configKey={`IMAGES.creatures.${item.key}`}
                    placeholderTitle={item.name}
                    icon={<Moon className="w-6 h-6" />}
                    className="w-full h-full rounded-lg"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#e5b85c]">
                  {item.chapter}
                </p>
                <h4 className="mt-1 font-display text-sm sm:text-[15px] font-bold text-[#eceaf6] leading-snug">
                  {item.name}
                </h4>
                <p className="text-[11px] italic text-[#9d7bf2]">
                  {item.scientific}
                </p>
                <p className="mt-1.5 text-xs text-[#a6a1c2] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Bloque 2: 25 Mascotas Residentes Visitables (Sistema Dual) */}
        <div className="rounded-2xl bg-[#19172e] border border-[#5ce1e6]/24 p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2 text-[#5ce1e6]">
                <Feather className="w-4 h-4 shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.15em]">
                  {t.residents.badge}
                </p>
              </div>
              <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#eceaf6]">
                {t.residents.title}
              </h3>
              <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#a6a1c2]">
                {t.residents.description}
              </p>
            </div>
            <p className="text-xs font-semibold text-[#e5b85c] tabular-nums shrink-0">
              {t.residents.meta}
            </p>
          </div>

          <div className="mt-7 pt-6 border-t border-[#5ce1e6]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {t.residents.items.map((item) => (
              <article
                key={item.key}
                className="group rounded-xl bg-[#221f3d]/75 border border-[#5ce1e6]/18 hover:border-[#5ce1e6]/45 transition-colors p-3.5 flex flex-col"
              >
                <div className="aspect-square w-full overflow-hidden rounded-lg border border-[#5ce1e6]/22 bg-[#141226]">
                  <SmartImage
                    src={IMAGES.creatures[item.key]}
                    alt={`${item.name} — ${item.scientific}`}
                    configKey={`IMAGES.creatures.${item.key}`}
                    placeholderTitle={item.name}
                    icon={<Feather className="w-6 h-6" />}
                    className="w-full h-full rounded-lg"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#5ce1e6]">
                  {item.chapter}
                </p>
                <h4 className="mt-1 font-display text-sm sm:text-[15px] font-bold text-[#eceaf6] leading-snug">
                  {item.name}
                </h4>
                <p className="text-[11px] italic text-[#9d7bf2]">
                  {item.scientific}
                </p>
                <p className="mt-1.5 text-xs text-[#a6a1c2] leading-relaxed">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Bloque 3 destacado Ala V: 6 Guardianes Legendarios + Fénix de Luz Estelar */}
        <div className="rounded-2xl bg-[#19172e] starfall-starfield border border-[#e5b85c]/30 p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-[#9d7bf2]">
              <Sparkles className="w-4 h-4 shrink-0" aria-hidden="true" />
              <p className="text-xs font-semibold tracking-[0.2em]">
                {t.wingV.kicker}
              </p>
            </div>
            <h3 className="mt-3 font-display text-xl sm:text-2xl font-bold text-[#e5b85c] leading-snug [text-wrap:balance]">
              {t.wingV.title}
            </h3>
            <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#cfcce0] max-w-2xl">
              {t.wingV.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#5ce1e6] tabular-nums">
              <span>{t.wingV.meta[0]}</span>
              <span className="text-[#a6a1c2]/50" aria-hidden="true">
                ·
              </span>
              <span>{t.wingV.meta[1]}</span>
              <span className="text-[#a6a1c2]/50" aria-hidden="true">
                ·
              </span>
              <span className="text-[#e5b85c]">{t.wingV.meta[2]}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl bg-[#221f3d]/80 border border-[#e5b85c]/30 p-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 items-center">
              <div className="w-full sm:w-44 lg:w-full xl:w-44 shrink-0 aspect-square overflow-hidden rounded-lg border border-[#e5b85c]/35 bg-[#141226]">
                <SmartImage
                  src={IMAGES.creatures.fenixEstelar}
                  alt={`${t.wingV.featuredName} — ${t.wingV.featuredScientific}`}
                  configKey="IMAGES.creatures.fenixEstelar"
                  placeholderTitle={t.wingV.featuredName}
                  icon={<Sparkles className="w-7 h-7" />}
                  className="w-full h-full rounded-lg"
                  imgClassName="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1.5 text-left">
                <p className="text-xs font-semibold text-[#5ce1e6]">
                  {t.wingV.featuredLabel}
                </p>
                <h4 className="font-display text-lg font-bold text-[#e5b85c] leading-snug">
                  {t.wingV.featuredName}
                </h4>
                <p className="text-xs italic text-[#9d7bf2]">
                  {t.wingV.featuredScientific}
                </p>
                <p className="text-xs sm:text-sm text-[#cfcce0] leading-relaxed">
                  {t.wingV.featuredCaption}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
