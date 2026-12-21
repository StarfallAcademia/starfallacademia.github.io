import { useState, type ReactNode } from 'react';
import {
  BookOpen,
  Cat,
  Compass,
  FlaskConical,
  KeyRound,
  Leaf,
  Moon,
  Sparkles,
  Star,
  Telescope,
  Wind,
} from 'lucide-react';
import { IMAGES } from '../config/images';
import type { CharacterEntry, TranslationContent } from '../i18n/translations';
import { SmartImage } from './SmartImage';

interface CharactersSectionProps {
  t: TranslationContent['characters'];
}

type FilterKey = 'all' | 'leads' | 'faculty' | 'allies';

const CHARACTER_ICONS: Record<CharacterEntry['id'], ReactNode> = {
  aster: <Moon className="w-7 h-7" />,
  noctis: <Sparkles className="w-7 h-7" />,
  onyx: <Cat className="w-7 h-7" />,
  mortimer: <Star className="w-7 h-7" />,
  lyra: <Leaf className="w-7 h-7" />,
  cedric: <Compass className="w-7 h-7" />,
  hesperia: <BookOpen className="w-7 h-7" />,
  garrick: <FlaskConical className="w-7 h-7" />,
  barnaby: <KeyRound className="w-7 h-7" />,
  selene: <Telescope className="w-7 h-7" />,
  toby: <Wind className="w-7 h-7" />,
};

export function CharactersSection({ t }: CharactersSectionProps) {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [selectedId, setSelectedId] = useState<CharacterEntry['id'] | null>(null);

  const visibleCharacters =
    filter === 'all'
      ? t.list
      : t.list.filter((character) => character.group === filter);

  const filterButtons: { key: FilterKey; label: string }[] = [
    { key: 'all', label: t.filters.all },
    { key: 'leads', label: t.filters.leads },
    { key: 'faculty', label: t.filters.faculty },
    { key: 'allies', label: t.filters.allies },
  ];

  return (
    <section id="personajes" className="py-16 sm:py-22">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabecera 04 / PERSONAJES */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div className="max-w-2xl">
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

          {/* Filtro funcional por grupo */}
          <div
            role="group"
            aria-label={t.kicker}
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#19172e] border border-[#e5b85c]/20 self-start lg:self-end"
          >
            {filterButtons.map((btn) => (
              <button
                key={btn.key}
                type="button"
                onClick={() => setFilter(btn.key)}
                aria-pressed={filter === btn.key}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e5b85c] ${
                  filter === btn.key
                    ? 'bg-[#221f3d] text-[#e5b85c]'
                    : 'text-[#a6a1c2] hover:text-[#eceaf6]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        </div>

        {/* Galería de retratos en arco gótico (réplica del estilo de la captura 2) */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 sm:gap-6">
          {visibleCharacters.map((character, idx) => {
            const isExpanded = selectedId === character.id;
            const imgSrc = IMAGES.characters[character.id];
            const isWhiteBg = /\.(jpe?g)$/i.test(imgSrc);

            return (
              <article
                key={character.id}
                className="group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() =>
                    setSelectedId((prev) => (prev === character.id ? null : character.id))
                  }
                  aria-expanded={isExpanded}
                  className="text-left w-full flex flex-col focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5b85c] rounded-xl cursor-pointer"
                >
                  {/* Marco de retrato en arco gótico estilo pergamino iluminado de grimorio */}
                  <div className="aspect-[4/5] w-full transition-transform duration-200 group-hover:-translate-y-1">
                    <SmartImage
                      src={imgSrc}
                      alt={`${character.name} — ${character.role}`}
                      configKey={`IMAGES.characters.${character.id}`}
                      placeholderTitle={t.portraitPlaceholder}
                      icon={CHARACTER_ICONS[character.id]}
                      arched
                      hatched={idx === 0}
                      className={`w-full h-full isolate bg-[radial-gradient(ellipse_at_50%_38%,#f5f0e4_0%,#e5dcc8_68%,#cbbda2_100%)] shadow-[inset_0_0_26px_rgba(15,14,28,0.3)] transition-all ${
                        isExpanded
                          ? 'ring-2 ring-[#e5b85c]/80'
                          : 'ring-1 ring-[#e5b85c]/35 group-hover:ring-[#9d7bf2]/75'
                      }`}
                      imgClassName={`w-full h-full object-contain object-bottom px-2 pt-3 pb-1.5 transition-transform duration-300 group-hover:scale-[1.03] ${
                        isWhiteBg
                          ? 'mix-blend-multiply'
                          : 'drop-shadow-[0_6px_12px_rgba(15,14,28,0.28)]'
                      }`}
                    />
                  </div>

                  {/* Nombre y rol bajo el arco */}
                  <div className="mt-3.5 px-0.5">
                    <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#eceaf6] group-hover:text-[#e5b85c] transition-colors leading-snug">
                      {character.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[#9d7bf2]">
                      {character.role}
                    </p>
                    <p className="mt-1 text-xs text-[#a6a1c2] leading-snug">
                      {character.tagline}
                    </p>
                  </div>
                </button>

                {/* Nota breve expandible al pulsar la tarjeta */}
                <p
                  className={`mt-2 px-0.5 text-xs leading-relaxed text-[#cfcce0] transition-opacity duration-200 ${
                    isExpanded ? 'block opacity-100' : 'line-clamp-2 text-[#a6a1c2]/85'
                  }`}
                >
                  {character.bio}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
