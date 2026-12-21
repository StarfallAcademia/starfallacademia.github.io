/**
 * ============================================================================
 * CONFIGURACIÓN CENTRALIZADA DE IMÁGENES Y ENLACES — STARFALL: ACADEMIA DE MAGIA
 * ============================================================================
 * Sincronizado con la Biblia Maestra (GDD v3.3) y los nombres reales de tus
 * assets de Unity (`Assets/Sprites/...`).
 *
 * CÓMO PONER TUS IMÁGENES REALES:
 * 1. Coloca tus archivos en `/public/images/` (o adjúntalos aquí por tandas de 3–4).
 * 2. Cambia únicamente la ruta correspondiente en este objeto `IMAGES`.
 * 3. Si una ruta está vacía (""), la web muestra un marco elegante Dark Academia
 *    indicando el campo exacto a rellenar.
 */

export const IMAGES = {
  // ── 1. IDENTIDAD Y CABECERA (HERO) ─────────────────────────────────────────
  // Icono cuadrado superior (1:1) → AppIcon oficial (Aster y Onyx ante las puertas de Starfall)
  logo: '/assets/aistudio/AppIcon_fe8615f9.jpeg',

  // Fondo panorámico del Hero (16:9) → Castillo mágico bajo la luna (o tu Bg_Carga / Intro_1)
  heroBg: '/src/assets/images/hero_starfall_castle_1797856753556.jpg',

  // Captura vertical dentro del teléfono del Hero (9:19) → Hub real del Invernadero con Aster, Onyx y Tortuga
  phoneMockup: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_18.12.11__1__2f44c6fa.jpeg',

  // Fondo sutil de la tarjeta de 4 Generadores → Caldero de Alquimia real del juego
  featureCauldron: '/assets/aistudio/Gen_CalderoAlquimia.png_9c3204ea.jpg',

  // ── 1B. ESCENAS DE HISTORIA, MAPA Y FONDO BETA ────────────────────────────
  story: {
    // Escena de introducción: Onyx ante el retrato de plata de Mortimer Blackwood
    introPortrait: '/assets/aistudio/Intro_4_769799ec.jpg',
    // Mapa vertical en corte transversal de las 5 Alas de Starfall
    academyMap: '/assets/aistudio/Bg_MapaAcademia.png_f83b61e7.jpg',
    // Fondo nocturno de carga de la academia con aurora y círculo rúnico
    betaBackdrop: '/assets/aistudio/Bg_Carga.png_df3c406f.jpg',
  },

  // ── 1B-2. ICONOS Y ORNAMENTO DE LA SECCIÓN 01 / EL MISTERIO ───────────────
  mysteryIcons: {
    cataclysm: '/assets/aistudio/01_EL_CATACLISMO_DE_HACE_DIEZ_A_OS_15c820bb.png',
    eighthFounder: '/assets/aistudio/02_EL_OCTAVO_FUNDADOR_EXILIADO_3ebefa89.png',
    cluesBoard: '/assets/aistudio/03_TABLERO_DE_LAS_39_PISTAS_E_INSIGNIAS_093b6d49.png',
    dossierLetter: '/assets/aistudio/Expediente_de_Starfall_f9edebaf.png',
    ornamentDivider: '/assets/aistudio/Separador_ornamental_898faf67.png',
  },

  // ── 1B-3. ICONOS DE LA SECCIÓN 05 / BETA CERRADA Y TRIPLEK STUDIO ─────────
  betaIcons: {
    joinGroup: '/assets/aistudio/_NETE_AL_GRUPO_DE_TESTERS_c58d9331.jpg',
    acceptPlay: '/assets/aistudio/ACEPTA_LA_INVITACI_N_Y_JUEGA_1b118fee.jpg',
    hourglass14d: '/assets/aistudio/LA_ACADEMIA_TE_EST__ESPERANDO_1d7f6a26.jpg',
    studioSeal: '/assets/aistudio/pie_de_p_gina_f663eed5.jpg',
  },

  // ── 1C. GENERADORES Y RECURSOS DEL TABLERO (SECCIÓN 02) ───────────────────
  generators: {
    caldero: '/assets/aistudio/Gen_CalderoAlquimia.png_9c3204ea.jpg',
    baul: '/assets/aistudio/Gen_BaulConserje.png_7de14ecc.jpg',
    // Opcionales si quieres añadir los otros 2 generadores reales:
    astrolabio: '',
    telar: '',
  },

  resources: {
    energyChest: '/assets/aistudio/Energia_5_f857d3cb.jpg',
    gemChest: '/assets/aistudio/Gema_5_ee6da1ad.jpg',
    moonDustPouch: '/assets/aistudio/Bolsa_Polvo_Lunar.png_f5dec65f.png',
  },

  // ── 2. LAS 5 ALAS DE LA ACADEMIA (SECCIÓN 01) ──────────────────────────────
  // Ilustraciones panorámicas (16:9 o 4:3) para cada una de las 5 Alas
  wings: {
    // Ala I · Ala de los Fundadores
    ala1: '/assets/aistudio/Ala_I___Ala_de_los_Fundadores_7156bd4f.jpg',
    // Ala II · Jardines y Claustros Laterales
    ala2: '/assets/aistudio/Ala_II___Jardines_y_Claustros_Laterales_b3803327.jpg',
    // Ala III · Saber y Alquimia
    ala3: '/assets/aistudio/Ala_III___Saber_y_Alquimia_c8786856.jpg',
    // Ala IV · Subsuelo y Cimientos
    ala4: '/assets/aistudio/Ala_IV___Subsuelo_y_Cimientos_8ca11620.jpg',
    // Ala V · La Cúpula Astral y Cámaras Secretas
    ala5: '/assets/aistudio/Ala_V___C_pula_Astral_y_C_maras_Secretas_c1719263.jpg',
  },

  // ── 3. GALERÍA REAL Y MINIJUEGO DE GARRICK (SECCIÓN 02) ────────────────────
  gallery: {
    // Captura real del tablero Merge-2 7×9 en Android (Caldero, pedidos y guía de Onyx)
    board7x9: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_18.12.11__2__c48b14cf.jpeg',

    // Vestíbulo de los Ecos (Cap. 1) — ANTES (Nv. 0) y DESPUÉS (Nv. 8)
    vestibuloBefore: '/assets/aistudio/Estancia_Cap1_0.jpg_8b716f8b.jpg',
    vestibuloAfter: '/assets/aistudio/Estancia_Cap1_8_1dab67e4.jpg',

    // Invernadero de Cristal Lunar (Cap. 2) — ANTES (Nv. 0) y DESPUÉS (Nv. 14)
    invernaderoBefore: '/assets/aistudio/Estancia_Cap2_0.jpg_5c0c82bc.jpg',
    invernaderoAfter: '/assets/aistudio/Estancia_Cap2_14.jpg_8fa59058.jpg',

    // Biblioteca de las Sombras (Cap. 3) — ANTES (Nv. 0) y DESPUÉS (Nv. 15)
    bibliotecaBefore: '/assets/aistudio/Estancia_Cap3_0_7381b04c.jpg',
    bibliotecaAfter: '/assets/aistudio/Estancia_Cap3_15_d595d0f3.jpg',

    // Santuario Especial 5×5 de Leoneluz → Captura real en Android
    sanctuary5x5: '/assets/aistudio/WhatsApp_Image_2026-12-17_at_18.12.11_615c60b4.jpeg',

    // Minijuego El Juego de las Pociones de Garrick → Captura real en Android
    garrickPotions: '/assets/aistudio/minijuego_pociones_92d0f3e3.png',
  },

  // ── 4. CRIATURAS MÁGICAS — 2 POR ALA (I–IV) + 1 LEGENDARIA (ALA V) ─────────
  creatures: {
    // Los 8 Santuarios Especiales 5×5 (2 por cada Ala regular I–IV)
    // Ala I (Cap. 1 · Vestíbulo)
    leoneluz: '/assets/aistudio/Leoneluz_eaf3d8c7.jpg',
    // Ala I (Cap. 4 · Torre de Alquimia)
    mapacheCaldero: '/assets/aistudio/Mapache-Caldero_de_Cobre_72eff1ab.jpg',
    // Ala II (Cap. 9 · Sala de Artefactos)
    esfingeCachorro: '/assets/aistudio/Esfinge-Cachorro_de_Oro_y_Lapisl_zuli_a5fd75c8.jpg',
    // Ala II (Cap. 13 · Galería de los Espejos Temporales)
    fenrisol: '/assets/aistudio/Fenrisol__Umbralobo_9ce7909e.jpg',
    // Ala III (Cap. 19 · Cámara del Sello)
    lincePrisma: '/assets/aistudio/Lince-Prisma_del_Octagrama_9b3d9c2c.jpg',
    // Ala III (Cap. 24 · Observatorio del Cometa Ámbar)
    zorroFenec: '/assets/aistudio/Zorro-F_nec_de_Obsidiana_y__mbar_f4359a03.jpg',
    // Ala IV (Cap. 28 · Cámara Astral del Subsuelo)
    wyvernAmatista: '/assets/aistudio/Wyvern_de_Amatista_y_Musgo_b07aaaf6.jpg',
    // Ala IV (Cap. 31 · Estanque de los Tinteros Antiguos)
    dragonAjolote: '/assets/aistudio/Drag_n-Ajolote_de_Tinta_e5472d13.jpg',

    // Mascotas Residentes Visitables (1 muestra por cada Ala regular I–IV)
    // Ala I (Cap. 2 · Invernadero de Cristal Lunar)
    tortugaInvernadero: '/assets/aistudio/Tortuga-Invernadero_c4d9a384.jpg',
    // Ala II (Cap. 14 · Piscinas Termales)
    cisneNenufar: '/assets/aistudio/Cisne-Nen_far_de_Cristal_ff44254f.jpg',
    // Ala III (Cap. 23 · Conservatorio de las Esferas)
    medusaCarillon: '/assets/aistudio/Medusa-Carill_n_fc41d92d.jpg',
    // Ala IV (Cap. 26 · Santuario de las Runas)
    ciervoLineaLey: '/assets/aistudio/Ciervo-L_nea_Ley_976ab53d.jpg',

    // Ala V · Cúpula Astral (Secreta II · Guardián Legendario del Astrolabio 4×4)
    fenixEstelar: '/assets/aistudio/F_nix_de_Luz_Estelar_ce904196.jpg',
  },

  // ── 5. RETRATOS DE PERSONAJES (SECCIÓN 04 — 11 PERSONAJES) ─────────────────
  // Ilustraciones oficiales de los 11 personajes de Starfall
  characters: {
    aster: '/assets/aistudio/Char_Aster_ea929029.png',
    noctis: '/assets/aistudio/Char_Noctis_0eb89274.png',
    onyx: '/assets/aistudio/0Char_Onyx_7ed89ad5.png',
    mortimer: '/assets/aistudio/Char_Mortimer_04448308.png',
    lyra: '/assets/aistudio/Char_Lyra_e188de63.png',
    cedric: '/assets/aistudio/Char_Cedric_bb282490.png',
    hesperia: '/assets/aistudio/Char_Hesperia.png_edf5f653.jpg',
    garrick: '/assets/aistudio/Char_Garrick.png_ffaa13bc.jpg',
    barnaby: '/assets/aistudio/Char_Barnaby.png_cb959389.png',
    selene: '/assets/aistudio/Char_Selene.png_1bcaba64.jpg',
    toby: '/assets/aistudio/Char_Toby.png_f3cf2eee.jpg',
  },
} as const;

/**
 * ============================================================================
 * ENLACES DE LA BETA CERRADA Y CONTACTO (TRIPLEK STUDIO)
 * ============================================================================
 */
export const BETA_LINKS = {
  googleGroupUrl: 'https://groups.google.com/g/starfall-magic-academy-testers',
  googlePlayOptInUrl: 'https://play.google.com/apps/testing/com.triplekstudio.starfallmagicacademy',
  contactEmail: 'starfall.academia@gmail.com',
  privacyPolicyUrl: 'https://starfallacademia.github.io/triplekstudio-privacy/',
} as const;
