export const sukunaCharacter = {
  id: 'sukuna',
  name: 'Sukuna',
  role: 'Pressão & Domínio Absoluto',
  sharedHub: 'ilha-dupla',
  aesthetics: {
    palette: {
      primary: '#e11d48',
      secondary: '#fbcfe8',
      dark: '#14060a',
      accent: '#fb7185',
      sceneBgTop: '#160409',
      sceneBgBottom: '#380916'
    },
    silhouette: 'largo-imponente-postura-dominante',
    features: [
      'cabelo rosado penteado para trás com volume',
      'marcas negras/carmesim simétricas no rosto e peito',
      'olhos afiados e expressão fria de superioridade',
      'kimono claro com faixa escura e aura de corte'
    ],
    moods: {
      idle: 'sorriso-cortante',
      taunt: 'pressao-pura',
      care: 'sobriedade-firme'
    }
  },
  renderSprite() {
    return `
      <svg viewBox="0 0 180 220" class="nox-sprite sprite-sukuna" aria-label="Personagem Sukuna">
        <defs>
          <radialGradient id="sukunaAura" cx="50%" cy="48%" r="52%">
            <stop offset="0%" stop-color="#e11d48" stop-opacity="0.35" />
            <stop offset="75%" stop-color="#881337" stop-opacity="0.1" />
            <stop offset="100%" stop-color="#881337" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="sukunaRobe" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f8fafc" />
            <stop offset="100%" stop-color="#cbd5e1" />
          </linearGradient>
          <linearGradient id="sukunaHair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fbcfe8" />
            <stop offset="60%" stop-color="#f472b6" />
            <stop offset="100%" stop-color="#be185d" />
          </linearGradient>
          <linearGradient id="sukunaSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fed7aa" />
            <stop offset="100%" stop-color="#fdba74" />
          </linearGradient>
        </defs>

        <circle cx="90" cy="108" r="80" fill="url(#sukunaAura)" />
        <ellipse cx="90" cy="206" rx="44" ry="8" fill="rgba(20, 6, 10, 0.62)" />

        <!-- Hakama escuro largo -->
        <path d="M62 138 L56 198 L84 198 L89 152 L91 152 L96 198 L124 198 L118 138 Z" fill="#18090e" stroke="#4c0519" stroke-width="1.5" />
        <!-- Sandálias -->
        <rect x="57" y="198" width="25" height="6" rx="2" fill="#451a03" />
        <rect x="98" y="198" width="25" height="6" rx="2" fill="#451a03" />

        <!-- Tronco / Kimono aberto com peito marcado -->
        <path d="M52 84 L128 84 L120 140 L60 140 Z" fill="url(#sukunaRobe)" stroke="#334155" stroke-width="1.5" />
        <!-- Peitoral exposto -->
        <path d="M74 84 L90 116 L106 84 Z" fill="url(#sukunaSkin)" />
        <!-- Marcas no peito -->
        <path d="M79 92 H86 M94 92 H101 M82 100 H88 M92 100 H98" stroke="#18090e" stroke-width="2" stroke-linecap="round" />
        <!-- Faixa obi escura na cintura -->
        <rect x="60" y="126" width="60" height="14" rx="3" fill="#18090e" stroke="#e11d48" stroke-width="1.2" />

        <!-- Mangas largas e braços firmes -->
        <path d="M52 84 L34 118 L52 126 L62 102 Z" fill="url(#sukunaRobe)" stroke="#334155" stroke-width="1.4" />
        <path d="M128 84 L146 118 L128 126 L118 102 Z" fill="url(#sukunaRobe)" stroke="#334155" stroke-width="1.4" />
        <path d="M40 118 L46 134 L54 130 L49 116 Z" fill="url(#sukunaSkin)" />
        <path d="M140 118 L134 134 L126 130 L131 116 Z" fill="url(#sukunaSkin)" />

        <!-- Pescoço -->
        <rect x="82" y="68" width="16" height="16" rx="4" fill="url(#sukunaSkin)" />

        <!-- Rosto angular -->
        <path
          d="M67 42 Q67 24 90 24 Q113 24 113 42 Q112 61 90 72 Q68 61 67 42 Z"
          fill="url(#sukunaSkin)"
          stroke="#9a3412"
          stroke-width="0.9"
        />

        <!-- Marcas faciais características -->
        <path d="M71 35 L79 38 M109 35 L101 38" stroke="#18090e" stroke-width="2" stroke-linecap="round" />
        <path d="M70 49 L78 51 M110 49 L102 51" stroke="#18090e" stroke-width="2.1" stroke-linecap="round" />
        <path d="M87 28 V34 M93 28 V34" stroke="#18090e" stroke-width="1.8" stroke-linecap="round" />

        <!-- Olhos afiados carmesim -->
        <polygon points="74,42 84,44 76,46" fill="#e11d48" />
        <polygon points="106,42 96,44 104,46" fill="#e11d48" />

        <!-- Sorriso cortante -->
        <path d="M80 58 Q90 63 101 56" stroke="#18090e" stroke-width="2.2" stroke-linecap="round" fill="none" />

        <!-- Cabelo rosado penteado para cima/trás -->
        <g fill="url(#sukunaHair)" stroke="#881337" stroke-width="1.1" stroke-linejoin="round">
          <path d="M66 38 Q62 20 76 14 Q90 8 104 14 Q118 20 114 38 Q104 28 90 27 Q76 28 66 38 Z" />
          <path d="M74 18 L78 7 L86 16 Z" />
          <path d="M85 15 L90 5 L95 15 Z" />
          <path d="M94 16 L102 7 L106 18 Z" />
        </g>

        <!-- Linhas de corte no ar -->
        <line x1="34" y1="62" x2="54" y2="48" stroke="#fb7185" stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
        <line x1="128" y1="52" x2="148" y2="66" stroke="#fb7185" stroke-width="1.6" stroke-linecap="round" opacity="0.8" />
      </svg>
    `;
  }
};
