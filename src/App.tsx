import { useEffect, useState } from 'react';
import { TRANSLATIONS, type Language } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MysterySection } from './components/MysterySection';
import { GameplaySection } from './components/GameplaySection';
import { CreaturesSection } from './components/CreaturesSection';
import { CharactersSection } from './components/CharactersSection';
import { BetaSection } from './components/BetaSection';
import { Footer } from './components/Footer';

export default function App() {
  const [lang, setLang] = useState<Language>('es');
  const content = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = content.metaTitle;
  }, [lang, content.metaTitle]);

  return (
    <div className="min-h-screen bg-[#0f0e1c] text-[#eceaf6] flex flex-col">
      <Navbar lang={lang} onChangeLang={setLang} t={content.nav} />
      <main className="flex-1">
        <HeroSection t={content.hero} />
        <MysterySection t={content.mystery} />
        <GameplaySection t={content.game} />
        <CreaturesSection t={content.creatures} />
        <CharactersSection t={content.characters} />
        <BetaSection t={content.beta} />
      </main>
      <Footer t={content.footer} />
    </div>
  );
}
