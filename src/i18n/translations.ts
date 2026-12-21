export type Language = 'es' | 'en';

export interface CharacterEntry {
  id:
    | 'aster'
    | 'noctis'
    | 'onyx'
    | 'mortimer'
    | 'lyra'
    | 'cedric'
    | 'hesperia'
    | 'garrick'
    | 'barnaby'
    | 'selene'
    | 'toby';
  name: string;
  role: string;
  tagline: string;
  bio: string;
  group: 'leads' | 'faculty' | 'allies';
}

export interface WingEntry {
  key: 'ala1' | 'ala2' | 'ala3' | 'ala4' | 'ala5';
  numeral: string;
  title: string;
  roomsLabel: string;
  summary: string;
  highlight?: string;
}

export interface TranslationContent {
  metaTitle: string;
  nav: {
    mystery: string;
    game: string;
    creatures: string;
    characters: string;
    beta: string;
    joinBeta: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    footerItems: [string, string, string];
    phoneAlt: string;
    heroBgAlt: string;
  };
  mystery: {
    kicker: string;
    title: string;
    lead: string;
    pillars: {
      title: string;
      description: string;
    }[];
    boardTitle: string;
    boardSubtitle: string;
    boardStats: [string, string, string];
    introArtCaption: string;
    introZoomLabel: string;
    mapTitle: string;
    mapCaption: string;
    mapZoomLabel: string;
    closeModal: string;
    wingsKicker: string;
    wingsTitle: string;
    wings: WingEntry[];
  };
  game: {
    kicker: string;
    title: string;
    subtitle: string;
    cards: {
      mergeTitle: string;
      mergeDescription: string;
      generatorsTitle: string;
      generators: { name: string; chains: string; detail: string }[];
      chainsTitle: string;
      chainsDescription: string;
      chainsMeta: string;
      energyRewardLabel: string;
      gemRewardLabel: string;
      moonDustTitle: string;
      moonDustDescription: string;
      moonDustPouchAlt: string;
      moonDustLevels: string[];
      garrickTitle: string;
      garrickDescription: string;
      garrickMeta: string;
      garrickHighlights: [string, string, string];
      garrickImageTitle: string;
    };
    galleryTitle: string;
    gallerySubtitle: string;
    roomsShowcaseTitle: string;
    roomsShowcaseSubtitle: string;
    beforeLabel: string;
    afterLabel: string;
    zoomLabel: string;
    closeModal: string;
    placeholderHint: string;
    galleryItems: {
      board7x9: { title: string; subtitle: string; aspectNote: string };
      vestibulo: { title: string; subtitle: string; beforeNote: string; afterNote: string };
      invernadero: { title: string; subtitle: string; beforeNote: string; afterNote: string };
      biblioteca: { title: string; subtitle: string; beforeNote: string; afterNote: string };
      sanctuary5x5: { title: string; subtitle: string; aspectNote: string };
    };
  };
  creatures: {
    kicker: string;
    title: string;
    subtitle: string;
    sanctuaries: {
      badge: string;
      title: string;
      description: string;
      meta: string;
      items: {
        key:
          | 'leoneluz'
          | 'mapacheCaldero'
          | 'esfingeCachorro'
          | 'fenrisol'
          | 'lincePrisma'
          | 'zorroFenec'
          | 'wyvernAmatista'
          | 'dragonAjolote';
        chapter: string;
        name: string;
        scientific: string;
        description: string;
      }[];
    };
    residents: {
      badge: string;
      title: string;
      description: string;
      meta: string;
      items: {
        key: 'tortugaInvernadero' | 'cisneNenufar' | 'medusaCarillon' | 'ciervoLineaLey';
        chapter: string;
        name: string;
        scientific: string;
        description: string;
      }[];
    };
    wingV: {
      kicker: string;
      title: string;
      description: string;
      meta: [string, string, string];
      featuredLabel: string;
      featuredName: string;
      featuredScientific: string;
      featuredCaption: string;
    };
  };
  characters: {
    kicker: string;
    title: string;
    subtitle: string;
    filters: {
      all: string;
      leads: string;
      faculty: string;
      allies: string;
    };
    portraitPlaceholder: string;
    list: CharacterEntry[];
  };
  beta: {
    kicker: string;
    title: string;
    subtitle: string;
    durationNote: string;
    step1Title: string;
    step1Description: string;
    step1Cta: string;
    step2Title: string;
    step2Description: string;
    step2Cta: string;
    contactHeading: string;
    contactDescription: string;
    copyEmail: string;
    copiedEmail: string;
    sendEmail: string;
    bottomNotes: [string, string, string];
  };
  footer: {
    copyright: string;
    links: {
      mystery: string;
      beta: string;
      privacy: string;
    };
    privacyModalTitle: string;
    privacyModalBody: string;
    privacyClose: string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationContent> = {
  es: {
    metaTitle: 'Starfall: Academia de Magia — TripleK Studio',
    nav: {
      mystery: 'El misterio',
      game: 'El juego',
      creatures: 'Criaturas',
      characters: 'Personajes',
      beta: 'Beta cerrada',
      joinBeta: 'Unirme a la beta',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
    },
    hero: {
      eyebrow: 'UNA NUEVA HISTORIA ESTÁ A PUNTO DE DESPERTAR',
      titleLine1: 'RESTAURA LA MAGIA.',
      titleLine2: 'DESCUBRE LA FRACTURA.',
      subtitle:
        'Un acogedor juego Merge-2 de misterio narrativo para Android. Restaura 39 estancias encantadas en 5 Alas, rescata criaturas mágicas y descubre quién rompió el Sello del Observatorio hace diez años.',
      ctaPrimary: 'Unirme a la beta de Android',
      ctaSecondary: 'Explorar la academia',
      footerItems: [
        '39 estancias por restaurar',
        'Un misterio',
        'Hecho para jugar sin prisas',
      ],
      phoneAlt: 'Vista previa en teléfono de Starfall: Academia de Magia',
      heroBgAlt: 'Castillo mágico de Starfall bajo la luna llena y auroras nocturnas',
    },
    mystery: {
      kicker: '01 / EL MISTERIO',
      title: 'LA FRACTURA DE STARFALL',
      lead: 'Hace diez años, la Fractura Estelar partió el cielo sobre Starfall y silenció la academia bajo polvo estático. Hoy una carta sellada con la estrella de ocho puntas te nombra nuevo custodio, pero cada piedra restaurada susurra la misma verdad: alguien rompió el Sello del Observatorio desde dentro.',
      pillars: [
        {
          title: 'El cataclismo de hace diez años',
          description:
            'Una explosión de magia estelar hizo añicos el Sello del Observatorio, cerró las puertas de la escuela y dejó decenas de criaturas atrapadas en estancias selladas.',
        },
        {
          title: 'El Octavo Fundador exiliado',
          description:
            'Sellos de media luna partida, folios arrancados y crónicas borradas apuntan a un octavo fundador desterrado de los anales oficiales de la academia.',
        },
        {
          title: 'Tablero de las 39 Pistas e Insignias',
          description:
            'Cada una de las 39 estancias desbloquea automáticamente su Insignia de la Fractura en tu Expediente de Starfall y en las Crónicas del Grimorio.',
        },
      ],
      boardTitle: 'Expediente de Starfall y Crónicas de la Fractura',
      boardSubtitle:
        'Desde el Marco de Plata de Mortimer en el Vestíbulo hasta la Corona del Universo en la Cúpula Astral: reúne las 39 Pistas repartidas por las cinco Alas y reconstruye qué ocurrió aquella noche.',
      boardStats: [
        '39 Insignias de la Fractura',
        '5 Alas de la academia',
        '1 secreto por resolver',
      ],
      introArtCaption: 'Onyx frente al retrato de plata de Mortimer Blackwood',
      introZoomLabel: 'Ampliar escena de historia',
      mapTitle: 'Mapa de Starfall',
      mapCaption: 'Corte completo de las 5 Alas: del Subsuelo a la Cúpula Astral',
      mapZoomLabel: 'Ampliar mapa de la academia',
      closeModal: 'Cerrar vista ampliada',
      wingsKicker: 'CADA PUERTA, UN NUEVO CAPÍTULO',
      wingsTitle: 'CINCO ALAS. INFINITAS HISTORIAS.',
      wings: [
        {
          key: 'ala1',
          numeral: 'I',
          title: 'Ala de los Fundadores',
          roomsLabel: 'Cap. 1–8 · El rastro del sabotaje',
          summary:
            'El Vestíbulo de los Ecos, el Invernadero de Cristal Lunar, la Biblioteca de las Sombras, la Torre de Alquimia y el Comedor de las Velas Flotantes.',
        },
        {
          key: 'ala2',
          numeral: 'II',
          title: 'Jardines y Claustros',
          roomsLabel: 'Cap. 9–16 · El secreto del Consejo',
          summary:
            'La Sala de Artefactos Arcanos, la Cripta de los Fundadores, el Gran Observatorio Estelar, los Espejos Temporales y el Laberinto Lunar.',
        },
        {
          key: 'ala3',
          numeral: 'III',
          title: 'Saber y Alquimia',
          roomsLabel: 'Cap. 17–24 · El sacrificio de los guardianes',
          summary:
            'El Archivo Prohibido, el Puente de las Constelaciones, la Cámara del Sello de Starfall, el Teatro de las Ilusiones y el Observatorio del Cometa Ámbar.',
        },
        {
          key: 'ala4',
          numeral: 'IV',
          title: 'Subsuelo y Cimientos',
          roomsLabel: 'Cap. 25–33 · La verdad bajo las raíces',
          summary:
            'El Taller de Cartografía Celestial, el Salón del Gran Consejo, el Scriptorium de Blackwood y la Bóveda Celeste de la Cúpula Alta.',
        },
        {
          key: 'ala5',
          numeral: 'V',
          title: 'La Cúpula Astral',
          roomsLabel: 'Secretas I–VI · La memoria final',
          summary:
            'Seis cámaras celestiales regidas por el Astrolabio de Resonancia 4×4 donde las criaturas rescatadas iluminan el pasado de la Fractura.',
          highlight: '6 Guardianes Legendarios',
        },
      ],
    },
    game: {
      kicker: '02 / EL JUEGO',
      title: 'UN PEQUEÑO RITUAL. UNA GRAN AVENTURA.',
      subtitle:
        'Fusión acogedora en un tablero 7×9 sin prisas ni presiones: monta tus generadores arcanos, completa pedidos de alumnos y criaturas, y transforma cada estancia piedra a piedra.',
      cards: {
        mergeTitle: '4 Generadores Principales',
        mergeDescription:
          'Cada generador produce dos familias de objetos únicas para restaurar estancias, abrir cofres del custodio y completar tu Grimorio.',
        generatorsTitle: 'Generadores del tablero',
        generators: [
          {
            name: 'Caldero de Alquimia',
            chains: 'Alquimia y Pociones · Crecimiento Botánico',
            detail: 'Tu primer generador desde el minuto uno: destila rocío estelar, elixires y brotes luminiscentes.',
          },
          {
            name: 'Baúl del Conserje',
            chains: 'Limpieza Aérea · Escritura Mágica',
            detail: 'Se ensambla al cerrar el Vestíbulo para forjar escobas encantadas, tintas de oro y grimorios.',
          },
          {
            name: 'Gran Astrolabio Celeste',
            chains: 'Óptica Estelar · Relojes Astronómicos',
            detail: 'Se despierta en la Biblioteca de las Sombras (Cap. 3) con prismas, telescopios y cronómetros.',
          },
          {
            name: 'Gran Telar Encantado',
            chains: 'Sastrería Arcana · Orfebrería y Joyas',
            detail: 'Teje capas de custodio, hilos lunares, amuletos rúnicos y coronas dignas de los Fundadores.',
          },
        ],
        chainsTitle: '8 Cadenas de Fusión (8 niveles)',
        chainsDescription:
          'Ocho ramas artesanales con 8 niveles progresivos cada una, registradas en tu Grimorio con recompensas de Energía y Gemas por cada descubrimiento.',
        chainsMeta: '8 cadenas · 8 niveles por cadena · Tablero 7×9',
        energyRewardLabel: 'Cofre de Energía',
        gemRewardLabel: 'Cofre de Gemas',
        moonDustTitle: 'Polvo Lunar (4 niveles)',
        moonDustDescription:
          'Fusiona motas plateadas en 4 niveles de pureza y recógelas cuando quieras para alimentar los Santuarios 5×5 y acariciar cada día a tus criaturas residentes.',
        moonDustPouchAlt: 'Bolsa de Polvo Lunar de Starfall',
        moonDustLevels: [
          'Nv. 1 · Mota de Polvo Lunar',
          'Nv. 2 · Vial Lunar',
          'Nv. 3 · Frasco Lunar',
          'Nv. 4 · Esencia Lunar Pura',
        ],
        garrickTitle: 'El Juego de las Pociones de Garrick',
        garrickDescription:
          'Se abre al completar la Torre de Alquimia (Cap. 4): un relajante puzle de ordenar frascos de colores por capas para seguir jugando a tu ritmo cuando descansas del tablero principal.',
        garrickMeta: 'Minijuego integrado · Torre de Alquimia (Cap. 4)',
        garrickHighlights: [
          '5 velas propias · Sin gastar energía',
          'Símbolos en cada color (accesible)',
          'Premios diarios de Monedas y Polvo Lunar',
        ],
        garrickImageTitle: 'Captura · Juego de las Pociones',
      },
      galleryTitle: 'Galería Real de Starfall',
      gallerySubtitle:
        'Capturas reales de Android sin recortes ni distorsiones. Explora los tableros en vivo y compara el Antes y Después de las primeras estancias.',
      roomsShowcaseTitle: 'Evolución de estancias · Antes y Después',
      roomsShowcaseSubtitle:
        'Alterna entre el nivel inicial en ruinas (Nv. 0) y la restauración completa en los tres primeros capítulos del Ala de los Fundadores.',
      beforeLabel: 'Antes',
      afterLabel: 'Después',
      zoomLabel: 'Ampliar captura',
      closeModal: 'Cerrar vista ampliada',
      placeholderHint: 'Configurable en src/config/images.ts',
      galleryItems: {
        board7x9: {
          title: 'Tablero Merge-2 (7×9)',
          subtitle: 'Generadores con pedestal rúnico, barra de pedidos de personajes y mascotas, y cofres bajo demanda.',
          aspectNote: 'Captura real en Android · Tablero 7×9',
        },
        vestibulo: {
          title: 'Vestíbulo de los Ecos (Cap. 1)',
          subtitle: 'Evolución real de las 8 tareas de restauración: del polvo estático al cálido hogar de Mortimer y Onyx.',
          beforeNote: 'Nivel 0/8 · Estado en ruinas',
          afterNote: 'Nivel 8/8 · Estancia completada',
        },
        invernadero: {
          title: 'Invernadero de Cristal Lunar (Cap. 2)',
          subtitle: 'Evolución de las 14 reformas junto a Lyra Bloom hasta despertar a la Tortuga-Invernadero.',
          beforeNote: 'Nivel 0/14 · Estado en ruinas',
          afterNote: 'Nivel 14/14 · Estancia completada',
        },
        biblioteca: {
          title: 'Biblioteca de las Sombras (Cap. 3)',
          subtitle: 'Evolución de las 15 reformas junto a Hesperia Quill hasta encender el Gran Astrolabio y los tomos flotantes.',
          beforeNote: 'Nivel 0/15 · Estado en ruinas',
          afterNote: 'Nivel 15/15 · Estancia completada',
        },
        sanctuary5x5: {
          title: 'Santuario Especial (5×5)',
          subtitle: 'Tablero crepuscular independiente donde el Polvo Lunar despierta paso a paso a tu guardián.',
          aspectNote: 'Captura real · Santuario 5×5 de Leoneluz',
        },
      },
    },
    creatures: {
      kicker: '03 / CRIATURAS',
      title: 'NUNCA ESTARÁS A SOLAS.',
      subtitle:
        'Un sistema dual de criaturas mágicas: 8 Santuarios Especiales 5×5 alimentados con Polvo Lunar, 25 mascotas residentes que se quedan a vivir en tus estancias y 6 Guardianes Legendarios en la Cúpula Astral.',
      sanctuaries: {
        badge: 'Bloque 1 · Los 8 Santuarios Especiales (2 por Ala)',
        title: 'Santuarios Especiales 5×5',
        description:
          'Ocho tableros crepusculares independientes repartidos por las cuatro Alas regulares. Primero ensamblan su Altar con Polvo Lunar y después fusionan una cadena de 8 niveles hasta invocar a cada guardián.',
        meta: '8 tableros 5×5 · 2 guardianes por Ala (I–IV) · 1 Polvo Lunar por toque',
        items: [
          {
            key: 'leoneluz',
            chapter: 'Ala I · Cap. 1 (Vestíbulo)',
            name: 'Leoneluz',
            scientific: 'Leo Aurora',
            description:
              'Guardián solar del Vestíbulo cuya luz disipa el polvo estático mediante el Altar Lunar.',
          },
          {
            key: 'mapacheCaldero',
            chapter: 'Ala I · Cap. 4 (Torre Alquimia)',
            name: 'Mapache-Caldero de Cobre',
            scientific: 'Procyon Cuprum',
            description:
              'Despierta desde un Altar de Cobre de 5 piezas entre burbujas iridiscentes y elixires de Garrick.',
          },
          {
            key: 'esfingeCachorro',
            chapter: 'Ala II · Cap. 9 (Artefactos)',
            name: 'Esfinge-Cachorro',
            scientific: 'Sphinx Lapis',
            description:
              'Pequeña esfinge alada de oro y lapislázuli que custodia vitrinas y descifra reliquias selladas.',
          },
          {
            key: 'fenrisol',
            chapter: 'Ala II · Cap. 13 (Espejos)',
            name: 'Fenrisol · Umbralobo',
            scientific: 'Fenris Aether',
            description:
              'Lobo cristalino que proyecta reflejos de la academia antes de la Fractura en la Galería de Espejos.',
          },
          {
            key: 'lincePrisma',
            chapter: 'Ala III · Cap. 19 (Sello)',
            name: 'Lince-Prisma del Octagrama',
            scientific: 'Lynx Octagramma',
            description:
              'Proyecta ocho haces de luz sobre los pilares de oro para reactivar la Cámara del Sello.',
          },
          {
            key: 'zorroFenec',
            chapter: 'Ala III · Cap. 24 (Cometa Ámbar)',
            name: 'Zorro-Fénec de Obsidiana',
            scientific: 'Vulpes Sidus',
            description:
              'Cierra el Ala III captando frecuencias cósmicas para recalibrar las lentes del Observatorio Ámbar.',
          },
          {
            key: 'wyvernAmatista',
            chapter: 'Ala IV · Cap. 28 (Cámara Astral)',
            name: 'Wyvern de Amatista y Musgo',
            scientific: 'Wyvern Flora',
            description:
              'Guardián subterráneo que purifica corrientes inestables entre flores luminosas bajo los cimientos.',
          },
          {
            key: 'dragonAjolote',
            chapter: 'Ala IV · Cap. 31 (Tinteros)',
            name: 'Dragón-Ajolote de Tinta',
            scientific: 'Necturus Arcana',
            description:
              'Su estela iridiscente revela fórmulas invisibles en el Estanque de los Tinteros Antiguos.',
          },
        ],
      },
      residents: {
        badge: 'Bloque 2 · Compañeros Visitables (1 por Ala)',
        title: '25 Mascotas Residentes en tus Estancias',
        description:
          'Además de los 8 Santuarios, otras 25 criaturas mágicas despiertan al completar su estancia y se quedan a vivir en ella. Visítalas cada día, acarícialas con Polvo Lunar y recoge Monedas, Energía, Gemas o Fragmentos de Memoria.',
        meta: '25 residentes permanentes · Recompensas diarias · Alimentan los Tríos del Ala V',
        items: [
          {
            key: 'tortugaInvernadero',
            chapter: 'Ala I · Cap. 2 (Invernadero)',
            name: 'Tortuga-Invernadero',
            scientific: 'Testudo Hortus',
            description:
              'Esparce esporas purificadoras bajo la cúpula de cristal lunar y guarda cristales y hongos luminosos en su caparazón.',
          },
          {
            key: 'cisneNenufar',
            chapter: 'Ala II · Cap. 14 (Piscinas)',
            name: 'Cisne-Nenúfar de Cristal',
            scientific: 'Cygnus Nymphaea',
            description:
              'Purifica las aguas termales estancadas entre las columnas de jade y niebla de los claustros.',
          },
          {
            key: 'medusaCarillon',
            chapter: 'Ala III · Cap. 23 (Conservatorio)',
            name: 'Medusa-Carillón',
            scientific: 'Medusa Harmonia',
            description:
              'Flota como una campana de cristal en el Conservatorio y cada tentáculo hace tintinear una nota distinta.',
          },
          {
            key: 'ciervoLineaLey',
            chapter: 'Ala IV · Cap. 26 (Runas)',
            name: 'Ciervo-Línea Ley',
            scientific: 'Cervus Astralis',
            description:
              'Canaliza corrientes estelares ancestrales con su cornamenta luminosa entre los monolitos del Subsuelo.',
          },
        ],
      },
      wingV: {
        kicker: 'ALA V · LA CÚPULA ASTRAL (SECRETAS I–VI)',
        title: '6 Guardianes Legendarios en el Astrolabio de Resonancia 4×4',
        description:
          'En lo más alto de Starfall te aguardan seis cámaras secretas vinculadas a toda tu colección: forma Tríos de Resonancia con tus criaturas rescatadas y utiliza Fragmentos de Memoria Estelar obtenidos en visitas diarias para despejar el tablero 4×4, despertar a los 6 Guardianes Legendarios y revelar escenas del pasado.',
        meta: [
          'Astrolabio de Resonancia 4×4',
          'Tríos de Resonancia · 6 Legendarios',
          'Constelaciones permanentes en el Mapa',
        ],
        featuredLabel: 'Secreta II · Forja de las Constelaciones',
        featuredName: 'Fénix de Luz Estelar',
        featuredScientific: 'Phoenix Astralis',
        featuredCaption:
          'Guardián legendario del crisol de oro líquido y fuego azul que ilumina cómo comenzó la Fractura.',
      },
    },
    characters: {
      kicker: '04 / PERSONAJES',
      title: 'ALGUNAS ALMAS DEJAN HUELLA.',
      subtitle:
        'Amistades inesperadas, viejas lealtades y 11 personajes con expresiones propias que te acompañan en la historia y en los pedidos del tablero.',
      filters: {
        all: 'Todos (11)',
        leads: 'Protagonistas y guía',
        faculty: 'Maestros y guardianes',
        allies: 'Aliados y residentes',
      },
      portraitPlaceholder: 'Retrato pendiente',
      list: [
        {
          id: 'aster',
          name: 'Aster',
          role: 'Protagonista elegible',
          tagline: 'Heredera de la custodia',
          bio: 'Valiente, ingeniosa y con afinidad natural para canalizar la magia estelar. Si eliges jugar con Noctis, te acompaña como compañera y aparece en tus pedidos.',
          group: 'leads',
        },
        {
          id: 'noctis',
          name: 'Noctis',
          role: 'Protagonista elegible',
          tagline: 'El otro rostro del legado',
          bio: 'Observador, sereno y metódico con las runas antiguas. Todos los diálogos y crónicas de la academia se adaptan al protagonista que elijas.',
          group: 'leads',
        },
        {
          id: 'onyx',
          name: 'Onyx',
          role: 'Guía oficial · Familiar',
          tagline: 'Tu gato. Tu comienzo.',
          bio: 'Gato negro mágico de ojos esmeralda-dorados. Sarcástico, leal y goloso; te guía desde la primera fusión y reclama cada chimenea que enciendes.',
          group: 'leads',
        },
        {
          id: 'mortimer',
          name: 'Mortimer Blackwood',
          role: 'Antiguo director',
          tagline: 'Atrapado en un retrato de plata',
          bio: 'Teatral, exigente y sabio desde su marco encantado en el Vestíbulo de los Ecos; guarda los primeros recuerdos de la noche de la Fractura Estelar.',
          group: 'faculty',
        },
        {
          id: 'lyra',
          name: 'Lyra Bloom',
          role: 'Aprendiz de herbología',
          tagline: 'Guardiana del Invernadero',
          bio: 'Entusiasta, empática y algo despistada. Lidera la recuperación del Invernadero de Cristal Lunar (Cap. 2) y el cuidado de las criaturas del bosque.',
          group: 'allies',
        },
        {
          id: 'cedric',
          name: 'Cedric Vance',
          role: 'Rival · Óptica y Astronomía',
          tagline: 'Un prodigio indescifrable',
          bio: 'Alumno brillante, competitivo y reservado. Lleva investigaciones propias sobre el Observatorio y sabe más sobre la Fractura de lo que admite.',
          group: 'allies',
        },
        {
          id: 'hesperia',
          name: 'Hesperia Quill',
          role: 'Archivera de la Biblioteca',
          tagline: 'Guardiana de los tomos',
          bio: 'Curiosa y meticulosa custodia de la Biblioteca de las Sombras (Cap. 3). Lleva diez años sosteniendo los archivos y detecta los folios arrancados del Tratado Astral.',
          group: 'faculty',
        },
        {
          id: 'garrick',
          name: 'Maese Garrick Thorne',
          role: 'Maestro artesano y alquimista',
          tagline: 'Artífice de las pociones',
          bio: 'Forjador y alquimista bonachón encargado de la Torre de Alquimia (Cap. 4) y anfitrión del relajante Juego de las Pociones.',
          group: 'faculty',
        },
        {
          id: 'barnaby',
          name: 'Barnaby Glimmer',
          role: 'Fantasma residente',
          tagline: 'Anfitrión del Comedor',
          bio: 'Antiguo alumno aristócrata convertido en fantasma amable y teatral del Comedor de las Velas Flotantes (Cap. 5), fiel guardián del libro de cenas.',
          group: 'allies',
        },
        {
          id: 'selene',
          name: 'Profesora Selene Vane',
          role: 'Maestra de astronomía',
          tagline: 'Cartógrafa de las estrellas',
          bio: 'Docente veterana elegante y enigmática. Domina la óptica estelar y los astrolabios que revelan las anomalías del cielo desde la Fractura.',
          group: 'faculty',
        },
        {
          id: 'toby',
          name: 'Toby Pip',
          role: 'Cuidador aprendiz',
          tagline: 'Siempre con su polluelo estelar',
          bio: 'Joven aprendiz alegre y entregado que colabora en el Patio de las Criaturas Mágicas cuidando brotes botánicos y pequeños compañeros.',
          group: 'allies',
        },
      ],
    },
    beta: {
      kicker: '05 / BETA CERRADA (ANDROID)',
      title: 'LA ACADEMIA TE ESTÁ ESPERANDO.',
      subtitle:
        'Ayúdanos a pulir Starfall antes de su lanzamiento oficial. Buscamos testers voluntarios para nuestra prueba cerrada de 14 días en Google Play Console.',
      durationNote:
        'Solo necesitas un dispositivo Android y mantener la app instalada durante los 14 días de prueba. Tu opinión nos ayuda a ajustar el ritmo de capítulos, la economía y cada detalle mágico.',
      step1Title: 'Únete al grupo de testers',
      step1Description:
        'Accede al grupo oficial con la misma cuenta de Google que utilizas en Google Play.',
      step1Cta: '1. Unirme al grupo',
      step2Title: 'Acepta la invitación y juega',
      step2Description:
        'Activa tu acceso en Google Play Console y descarga Starfall directamente en tu móvil Android.',
      step2Cta: '2. Descargar en Android',
      contactHeading: 'Contacto directo con TripleK Studio',
      contactDescription:
        '¿Tienes dudas con el acceso, quieres enviarnos tu correo para la lista de testers o compartir sugerencias?',
      copyEmail: 'Copiar correo',
      copiedEmail: 'Correo copiado',
      sendEmail: 'Escribir a TripleK Studio',
      bottomNotes: [
        'Solo Android',
        'Prueba cerrada de 14 días',
        'Tu opinión hace magia',
      ],
    },
    footer: {
      copyright: '© 2026 TripleK Studio. Todos los derechos reservados.',
      links: {
        mystery: 'El misterio',
        beta: 'Beta cerrada',
        privacy: 'Política de privacidad',
      },
      privacyModalTitle: 'Política de privacidad · Beta cerrada',
      privacyModalBody:
        'Durante la fase de prueba cerrada de 14 días en Google Play Console, TripleK Studio únicamente utiliza tu dirección de correo de Google para habilitarte el acceso a la beta de Starfall: Academia de Magia y responder al feedback que decidas enviarnos. No compartimos ni vendemos datos a terceros.',
      privacyClose: 'Entendido',
    },
  },

  en: {
    metaTitle: 'Starfall: Magic Academy — TripleK Studio',
    nav: {
      mystery: 'The Mystery',
      game: 'Gameplay',
      creatures: 'Creatures',
      characters: 'Characters',
      beta: 'Closed Beta',
      joinBeta: 'Join the Beta',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'A NEW STORY IS ABOUT TO AWAKEN',
      titleLine1: 'RESTORE THE MAGIC.',
      titleLine2: 'UNCOVER THE FRACTURE.',
      subtitle:
        'A cozy narrative mystery Merge-2 game for Android. Restore 39 enchanted chambers across 5 Wings, rescue magical creatures, and uncover who shattered the Observatory Seal ten years ago.',
      ctaPrimary: 'Join the Android Beta',
      ctaSecondary: 'Explore the Academy',
      footerItems: [
        '39 chambers to restore',
        'One mystery',
        'Crafted for unhurried play',
      ],
      phoneAlt: 'Mobile preview of Starfall: Magic Academy',
      heroBgAlt: 'Starfall magical academy castle under a glowing full moon and starry aurora',
    },
    mystery: {
      kicker: '01 / THE MYSTERY',
      title: 'THE STARFALL FRACTURE',
      lead: 'Ten years ago, the Starfall Fracture split the sky above the academy and buried its halls under static dust. Tonight a letter sealed with the eight-pointed star names you the new Custodian—yet every restored stone whispers the same truth: someone broke the Observatory Seal from within.',
      pillars: [
        {
          title: 'The Cataclysm Ten Years Ago',
          description:
            'A surge of untamed starlight shattered the Observatory Seal, closed the school gates, and left dozens of magical creatures trapped in sealed rooms.',
        },
        {
          title: 'The Exiled Eighth Founder',
          description:
            'Split-crescent wax seals, torn treatises, and erased chronicles all point to an eighth founder banished from the academy’s official history.',
        },
        {
          title: 'The 39 Clues & Insignias Board',
          description:
            'Every restored chamber automatically unlocks its Fracture Insignia inside your Starfall Dossier and the Chronicles tab of your Grimoire.',
        },
      ],
      boardTitle: 'Starfall Dossier & Fracture Chronicles',
      boardSubtitle:
        'From Mortimer’s Silver Frame in the Vestibule to the Crown of the Universe in the Astral Dome: collect all 39 Clues across the five Wings and piece together what happened that night.',
      boardStats: [
        '39 Fracture Insignias',
        '5 Academy Wings',
        '1 secret to solve',
      ],
      introArtCaption: 'Onyx before Mortimer Blackwood’s enchanted silver portrait',
      introZoomLabel: 'Expand story artwork',
      mapTitle: 'Map of Starfall',
      mapCaption: 'Full cross-section of all 5 Wings: from the Subterranean Vaults to the Astral Dome',
      mapZoomLabel: 'Expand academy map',
      closeModal: 'Close expanded view',
      wingsKicker: 'EVERY DOOR, A NEW CHAPTER',
      wingsTitle: 'FIVE WINGS. ENDLESS STORIES.',
      wings: [
        {
          key: 'ala1',
          numeral: 'I',
          title: 'Founders’ Wing',
          roomsLabel: 'Ch. 1–8 · Trail of Sabotage',
          summary:
            'The Vestibule of Echoes, Moon-Glass Conservatory, Library of Shadows, Alchemy Tower, and Dining Hall of Floating Candles.',
        },
        {
          key: 'ala2',
          numeral: 'II',
          title: 'Gardens & Cloisters',
          roomsLabel: 'Ch. 9–16 · Secret of the Council',
          summary:
            'Hall of Arcane Artifacts, Founders’ Crypt, Grand Starlight Observatory, Gallery of Temporal Mirrors, and Lunar Hedge Labyrinth.',
        },
        {
          key: 'ala3',
          numeral: 'III',
          title: 'Knowledge & Alchemy',
          roomsLabel: 'Ch. 17–24 · The Guardians’ Sacrifice',
          summary:
            'Forbidden Vaults, Bridge of Constellations, Chamber of the Starfall Seal, Theatre of Illusions, and Amber Comet Observatory.',
        },
        {
          key: 'ala4',
          numeral: 'IV',
          title: 'Subterranean Foundations',
          roomsLabel: 'Ch. 25–33 · Truth Beneath the Roots',
          summary:
            'Celestial Cartography Workshop, Grand Council Hall, Headmaster Blackwood’s Scriptorium, and the High Dome Celestial Vault.',
        },
        {
          key: 'ala5',
          numeral: 'V',
          title: 'The Astral Dome',
          roomsLabel: 'Secrets I–VI · The Final Memory',
          summary:
            'Six celestial chambers governed by the 4×4 Resonance Astrolabe where rescued creatures illuminate the night of the Fracture.',
          highlight: '6 Legendary Guardians',
        },
      ],
    },
    game: {
      kicker: '02 / GAMEPLAY',
      title: 'A QUIET RITUAL. A GRAND ADVENTURE.',
      subtitle:
        'Cozy merging on a 7×9 board with zero stressful timers: assemble arcane generators, fulfill requests from scholars and rescued pets, and bring every room back to life stone by stone.',
      cards: {
        mergeTitle: '4 Core Generators',
        mergeDescription:
          'Each generator crafts two distinct item families to restore chambers, earn Custodian Chests, and fill your Grimoire.',
        generatorsTitle: 'Board Generators',
        generators: [
          {
            name: 'Alchemy Cauldron',
            chains: 'Alchemy & Potions · Botanical Growth',
            detail: 'Assembled in your very first minute to distill starlight dew, glowing elixirs, and enchanted sprouts.',
          },
          {
            name: 'Caretaker’s Trunk',
            chains: 'Aerial Cleaning · Magic Writing',
            detail: 'Completed as you finish the Vestibule, yielding enchanted brooms, gold ink, wax seals, and grimoires.',
          },
          {
            name: 'Grand Celestial Astrolabe',
            chains: 'Stellar Optics · Astronomic Clocks',
            detail: 'Awakens in the Library of Shadows (Ch. 3) to craft prisms, brass telescopes, and arcane chronometers.',
          },
          {
            name: 'Grand Enchanted Loom',
            chains: 'Arcane Tailoring · Jewelry & Goldsmithing',
            detail: 'Weaves custodian cloaks, lunar threads, runic amulets, and Founder crowns.',
          },
        ],
        chainsTitle: '8 Merge Chains (8 Tiers)',
        chainsDescription:
          'Eight crafted lines spanning 8 progressive tiers each, tracked in your Grimoire with Energy and Gem discovery rewards.',
        chainsMeta: '8 chains · 8 tiers each · 7×9 Board',
        energyRewardLabel: 'Energy Chest',
        gemRewardLabel: 'Gem Chest',
        moonDustTitle: 'Moon Dust (4 Tiers)',
        moonDustDescription:
          'Merge silver motes across 4 tiers of purity and collect them at any tier to feed 5×5 Sanctuaries and pet your resident creatures daily.',
        moonDustPouchAlt: 'Starfall Moon Dust Pouch',
        moonDustLevels: [
          'Tier 1 · Moon Dust Mote',
          'Tier 2 · Lunar Vial',
          'Tier 3 · Lunar Flask',
          'Tier 4 · Pure Lunar Essence',
        ],
        garrickTitle: 'Garrick’s Potion Game',
        garrickDescription:
          'Unlocks upon restoring the Alchemy Tower (Ch. 4): a soothing layered color-sorting vial puzzle so you can keep playing at your own pace whenever you take a breather from the main board.',
        garrickMeta: 'Built-in minigame · Alchemy Tower (Ch. 4)',
        garrickHighlights: [
          '5 dedicated candles · Zero energy spent',
          'Distinct symbols per color (accessible)',
          'Daily Coin & Moon Dust rewards',
        ],
        garrickImageTitle: 'Screenshot · Potion Game',
      },
      galleryTitle: 'Real In-Game Gallery',
      gallerySubtitle:
        'Real Android captures displayed with zero distortion. Explore the live boards and compare Before & After across the opening chambers.',
      roomsShowcaseTitle: 'Chamber Restorations · Before & After',
      roomsShowcaseSubtitle:
        'Toggle between the initial ruined state (Lv. 0) and full restoration across the first three chapters of the Founders’ Wing.',
      beforeLabel: 'Before',
      afterLabel: 'After',
      zoomLabel: 'Inspect screenshot',
      closeModal: 'Close expanded view',
      placeholderHint: 'Configured in src/config/images.ts',
      galleryItems: {
        board7x9: {
          title: '7×9 Merge-2 Board',
          subtitle: 'Runic-pedestal generators, character & pet order bar, and on-demand Custodian Chests.',
          aspectNote: 'Real Android capture · 7×9 Board',
        },
        vestibulo: {
          title: 'Vestibule of Echoes (Ch. 1)',
          subtitle: 'Real 8-step restoration: from static-dust ruins to Mortimer and Onyx’s warm hearth.',
          beforeNote: 'Level 0/8 · Ruined state',
          afterNote: 'Level 8/8 · Restored chamber',
        },
        invernadero: {
          title: 'Moon-Glass Conservatory (Ch. 2)',
          subtitle: 'Real 14-step botanical restoration alongside Lyra Bloom to awaken the Conservatory Tortoise.',
          beforeNote: 'Level 0/14 · Ruined state',
          afterNote: 'Level 14/14 · Restored chamber',
        },
        biblioteca: {
          title: 'Library of Shadows (Ch. 3)',
          subtitle: 'Real 15-step restoration alongside Hesperia Quill until the Grand Astrolabe and floating tomes awaken.',
          beforeNote: 'Level 0/15 · Ruined state',
          afterNote: 'Level 15/15 · Restored chamber',
        },
        sanctuary5x5: {
          title: '5×5 Special Sanctuary',
          subtitle: 'Dedicated twilight board where Moon Dust awakens your magical guardian step by step.',
          aspectNote: 'Real capture · Leoneluz 5×5 Sanctuary',
        },
      },
    },
    creatures: {
      kicker: '03 / CREATURES',
      title: 'YOU WILL NEVER WALK ALONE.',
      subtitle:
        'A dual magical creature system: 8 Special 5×5 Sanctuaries fueled by Moon Dust, 25 resident pets who stay in your restored rooms, and 6 Legendary Guardians in the Astral Dome.',
      sanctuaries: {
        badge: 'Tier 1 · All 8 Special Sanctuaries (2 per Wing)',
        title: '5×5 Special Sanctuaries',
        description:
          'Eight standalone twilight boards across the four regular Wings. Assemble each Altar with Moon Dust first, then merge an 8-tier creature chain to summon its guardian.',
        meta: '8 boards (5×5) · 2 guardians per Wing (I–IV) · 1 Moon Dust per Altar tap',
        items: [
          {
            key: 'leoneluz',
            chapter: 'Wing I · Ch. 1 (Vestibule)',
            name: 'Leoneluz',
            scientific: 'Leo Aurora',
            description:
              'Solar guardian of the Vestibule whose warm radiance clears static dust via the Lunar Altar.',
          },
          {
            key: 'mapacheCaldero',
            chapter: 'Wing I · Ch. 4 (Alchemy Tower)',
            name: 'Copper Cauldron Raccoon',
            scientific: 'Procyon Cuprum',
            description:
              'Awakens from a 5-piece Copper Altar amidst iridescent potion bubbles in Garrick’s Tower.',
          },
          {
            key: 'esfingeCachorro',
            chapter: 'Wing II · Ch. 9 (Artifacts)',
            name: 'Gold & Lapis Sphinx Cub',
            scientific: 'Sphinx Lapis',
            description:
              'A winged sphinx cub of gold and lapis lazuli guarding arcane displays and decoding sealed relics.',
          },
          {
            key: 'fenrisol',
            chapter: 'Wing II · Ch. 13 (Mirrors)',
            name: 'Fenrisol · Shadow-Wolf',
            scientific: 'Fenris Aether',
            description:
              'Crystal-backed wolf projecting reflections of the academy before the Fracture in the Mirror Gallery.',
          },
          {
            key: 'lincePrisma',
            chapter: 'Wing III · Ch. 19 (Seal)',
            name: 'Octagram Prism Lynx',
            scientific: 'Lynx Octagramma',
            description:
              'Projects eight starlight beams across golden pillars to reactivate the Chamber of the Seal.',
          },
          {
            key: 'zorroFenec',
            chapter: 'Wing III · Ch. 24 (Amber Comet)',
            name: 'Obsidian & Amber Fennec',
            scientific: 'Vulpes Sidus',
            description:
              'Crowns Wing III by sensing cosmic frequencies to recalibrate the Amber Observatory lenses.',
          },
          {
            key: 'wyvernAmatista',
            chapter: 'Wing IV · Ch. 28 (Astral Vault)',
            name: 'Amethyst & Moss Wyvern',
            scientific: 'Wyvern Flora',
            description:
              'Subterranean guardian purifying unstable magic amidst glowing blossoms beneath the foundations.',
          },
          {
            key: 'dragonAjolote',
            chapter: 'Wing IV · Ch. 31 (Inkwell Pool)',
            name: 'Ink Axolotl-Dragon',
            scientific: 'Necturus Arcana',
            description:
              'Its iridescent wake reveals invisible manuscripts and ancient formulas in the Inkwell Pool.',
          },
        ],
      },
      residents: {
        badge: 'Tier 2 · Visitable Companions (1 per Wing)',
        title: '25 Resident Pets Living in Your Chambers',
        description:
          'Beyond the 8 Sanctuaries, 25 more magical creatures awaken as you finish their rooms and stay there permanently. Visit them daily, pet them with Moon Dust, and collect Coins, Energy, Gems, or Memory Fragments.',
        meta: '25 permanent residents · Daily rewards · Fuel Wing V Resonance Trios',
        items: [
          {
            key: 'tortugaInvernadero',
            chapter: 'Wing I · Ch. 2 (Conservatory)',
            name: 'Conservatory Tortoise',
            scientific: 'Testudo Hortus',
            description:
              'Scatters purifying spores beneath the moon-glass dome, carrying glowing crystals and mushrooms in its shell.',
          },
          {
            key: 'cisneNenufar',
            chapter: 'Wing II · Ch. 14 (Pools)',
            name: 'Crystal Lotus Swan',
            scientific: 'Cygnus Nymphaea',
            description:
              'Purifies still thermal pools nestled among the misty jade columns of the cloisters.',
          },
          {
            key: 'medusaCarillon',
            chapter: 'Wing III · Ch. 23 (Conservatory)',
            name: 'Chime Jellyfish',
            scientific: 'Medusa Harmonia',
            description:
              'Drifts like a crystal bell through the Conservatory of Spheres, chiming a note from every golden bell.',
          },
          {
            key: 'ciervoLineaLey',
            chapter: 'Wing IV · Ch. 26 (Runes)',
            name: 'Leyline Stag',
            scientific: 'Cervus Astralis',
            description:
              'Channels ancient starlight currents with its radiant antlers between the monoliths beneath the academy.',
          },
        ],
      },
      wingV: {
        kicker: 'WING V · THE ASTRAL DOME (SECRETS I–VI)',
        title: '6 Legendary Guardians in the 4×4 Resonance Astrolabe',
        description:
          'At Starfall’s summit await six secret chambers tied to your entire collection: form Resonance Trios with rescued creatures and spend Starlight Memory Fragments earned from daily visits to clear the 4×4 seal board, awaken 6 Legendary Guardians, and unlock scenes from the past.',
        meta: [
          '4×4 Resonance Astrolabe',
          'Resonance Trios · 6 Legendaries',
          'Permanent Constellations on the Map',
        ],
        featuredLabel: 'Secret II · Forge of Constellations',
        featuredName: 'Starlight Phoenix',
        featuredScientific: 'Phoenix Astralis',
        featuredCaption:
          'Legendary guardian of liquid gold and azure starfire illuminating how the Fracture began.',
      },
    },
    characters: {
      kicker: '04 / CHARACTERS',
      title: 'SOME SOULS LEAVE A MARK.',
      subtitle:
        'Unexpected friendships, enduring loyalties, and 11 expressive characters who guide the story and visit your merge board with requests.',
      filters: {
        all: 'All (11)',
        leads: 'Protagonists & Guide',
        faculty: 'Masters & Keepers',
        allies: 'Allies & Residents',
      },
      portraitPlaceholder: 'Portrait slot',
      list: [
        {
          id: 'aster',
          name: 'Aster',
          role: 'Playable Protagonist',
          tagline: 'Heir to the Custody',
          bio: 'Brave, resourceful, and naturally attuned to starlight magic. If you choose Noctis, Aster stays by your side as a companion and visits your order bar.',
          group: 'leads',
        },
        {
          id: 'noctis',
          name: 'Noctis',
          role: 'Playable Protagonist',
          tagline: 'The other face of the legacy',
          bio: 'Calm, observant, and methodical with ancient runes. Every line of dialogue and chronicle adapts to the protagonist you choose.',
          group: 'leads',
        },
        {
          id: 'onyx',
          name: 'Onyx',
          role: 'Official Guide · Familiar',
          tagline: 'Your cat. Your beginning.',
          bio: 'A magical black cat with emerald-gold eyes. Witty, loyal, and fond of treats; he guides your first merges and claims every hearth you light.',
          group: 'leads',
        },
        {
          id: 'mortimer',
          name: 'Mortimer Blackwood',
          role: 'Former Headmaster',
          tagline: 'Trapped in a silver portrait',
          bio: 'Theatrical, exacting, and wise from his gilded frame in the Vestibule of Echoes—holding key memories from the night of the Fracture.',
          group: 'faculty',
        },
        {
          id: 'lyra',
          name: 'Lyra Bloom',
          role: 'Herbology Apprentice',
          tagline: 'Keeper of the Conservatory',
          bio: 'Warm, enthusiastic, and slightly scatterbrained. Leads the restoration of the Moon-Glass Conservatory (Ch. 2) and tends woodland creatures.',
          group: 'allies',
        },
        {
          id: 'cedric',
          name: 'Cedric Vance',
          role: 'Rival · Optics & Astronomy',
          tagline: 'An enigmatic prodigy',
          bio: 'Brilliant, competitive, and guarded. Conducts private research into the Observatory and knows far more about the Fracture than he admits.',
          group: 'allies',
        },
        {
          id: 'hesperia',
          name: 'Hesperia Quill',
          role: 'Chief Archivist',
          tagline: 'Guardian of the Library',
          bio: 'Curious, meticulous keeper of the Library of Shadows (Ch. 3) who kept the archives standing for ten years and uncovers torn astral folios.',
          group: 'faculty',
        },
        {
          id: 'garrick',
          name: 'Master Garrick Thorne',
          role: 'Master Artisan & Alchemist',
          tagline: 'Craftsman of potions',
          bio: 'Stout, kind-hearted smith and alchemist running the Alchemy Tower (Ch. 4) and host of the relaxing Potion Game.',
          group: 'faculty',
        },
        {
          id: 'barnaby',
          name: 'Barnaby Glimmer',
          role: 'Resident Ghost',
          tagline: 'Host of the Dining Hall',
          bio: 'A former aristocratic student turned gentle, theatrical ghost of the Dining Hall of Floating Candles (Ch. 5) and keeper of the supper ledger.',
          group: 'allies',
        },
        {
          id: 'selene',
          name: 'Professor Selene Vane',
          role: 'Astronomy Master',
          tagline: 'Cartographer of the stars',
          bio: 'Elegant and enigmatic veteran scholar specializing in stellar optics, astrolabes, and celestial anomalies left by the Fracture.',
          group: 'faculty',
        },
        {
          id: 'toby',
          name: 'Toby Pip',
          role: 'Apprentice Caretaker',
          tagline: 'Always with his starlight chick',
          bio: 'Cheerful young apprentice working in the Courtyard of Magical Creatures, caring for botanical sprouts and rescued companions.',
          group: 'allies',
        },
      ],
    },
    beta: {
      kicker: '05 / CLOSED BETA (ANDROID)',
      title: 'THE ACADEMY IS WAITING FOR YOU.',
      subtitle:
        'Help polish Starfall ahead of launch. We are inviting volunteer testers to join our 14-day Android closed test on Google Play Console.',
      durationNote:
        'All you need is an Android device and keeping the app installed across the 14-day test window. Your feedback directly shapes chapter pacing, economy, and every cozy detail.',
      step1Title: 'Join the Testers Group',
      step1Description:
        'Join the official Google Group using the same Google account linked to your Google Play Store.',
      step1Cta: '1. Join the Group',
      step2Title: 'Accept Invite & Play',
      step2Description:
        'Activate your closed test access on Google Play Console and download Starfall straight to Android.',
      step2Cta: '2. Download on Android',
      contactHeading: 'Direct Contact · TripleK Studio',
      contactDescription:
        'Questions about tester access, want to send your Google email for the invite list, or share feedback?',
      copyEmail: 'Copy email',
      copiedEmail: 'Email copied',
      sendEmail: 'Email TripleK Studio',
      bottomNotes: [
        'Android Only',
        '14-Day Closed Test',
        'Your feedback makes magic',
      ],
    },
    footer: {
      copyright: '© 2026 TripleK Studio. All rights reserved.',
      links: {
        mystery: 'The Mystery',
        beta: 'Closed Beta',
        privacy: 'Privacy Policy',
      },
      privacyModalTitle: 'Privacy Policy · Closed Beta',
      privacyModalBody:
        'During the 14-day closed test on Google Play Console, TripleK Studio uses your Google email address solely to grant closed-beta access to Starfall: Magic Academy and respond to feedback you choose to share. We never sell or share your information with third parties.',
      privacyClose: 'Got it',
    },
  },
};
