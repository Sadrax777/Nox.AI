export const picaPauCharacter = {
  id: 'pica-pau',
  name: 'Pica-Pau',
  role: 'Caos Cartunesco & Imprevisibilidade',
  sharedHub: null,
  aesthetics: {
    palette: {
      primary: '#ef4444',     // Topete vermelho vivo
      secondary: '#1d4ed8',   // Corpo azul escuro
      dark: '#111827',        // Contornos cartunescos fortes
      accent: '#facc15',      // Bico / destaque
      sceneBgTop: '#14261c',
      sceneBgBottom: '#264635'
    },
    silhouette: 'esguio-agitado-cartunesco',
    features: [
      'topete vermelho bem marcado e arrepiado',
      'corpo azul escuro e bico pontudo',
      'olhos grandes com expressão maluca/biruta',
      'energia agitada de desenho clássico'
    ],
    moods: {
      idle: 'olhar-biruta',
      taunt: 'risada-caotica',
      care: 'pausa-inesperada'
    }
  },
  renderSprite() {
    return `
      <svg viewBox="0 0 120 140" class="nox-sprite sprite-picapau" aria-label="Bonequinho do Pica-Pau">
        <ellipse cx="60" cy="130" rx="24" ry="6" fill="rgba(239, 68, 68, 0.25)" />
        <!-- Cauda / Corpo azul -->
        <path d="M46 66 Q34 92 42 114 L56 104 L66 116 Q76 94 72 66 Z" fill="#1d4ed8" stroke="#111827" stroke-width="2.2" />
        <!-- Peito claro -->
        <ellipse cx="58" cy="84" rx="10" ry="15" fill="#f8fafc" />
        <!-- Braços/asas -->
        <path d="M46 72 L31 82 L39 89" fill="#1d4ed8" stroke="#111827" stroke-width="2" stroke-linejoin="round" />
        <path d="M72 72 L87 80 L79 88" fill="#1d4ed8" stroke="#111827" stroke-width="2" stroke-linejoin="round" />
        <!-- Pernas/pés -->
        <path d="M48 110 L44 125 L52 125" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" fill="none" />
        <path d="M66 110 L70 125 L62 125" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" fill="none" />
        <!-- Cabeça -->
        <circle cx="58" cy="44" r="17" fill="#1d4ed8" stroke="#111827" stroke-width="2.2" />
        <!-- Bochecha clara e bico -->
        <ellipse cx="55" cy="48" rx="9" ry="7" fill="#f8fafc" />
        <polygon points="68,42 94,46 68,51" fill="#facc15" stroke="#111827" stroke-width="2" stroke-linejoin="round" />
        <!-- Olhos birutas -->
        <circle cx="56" cy="40" r="6" fill="#ffffff" stroke="#111827" stroke-width="1.8" />
        <circle cx="66" cy="41" r="5" fill="#ffffff" stroke="#111827" stroke-width="1.8" />
        <circle cx="57" cy="40" r="2.2" fill="#111827" />
        <circle cx="67" cy="41" r="1.8" fill="#111827" />
        <!-- Topete vermelho -->
        <path d="M44 30 L28 14 L43 20 L40 8 L53 19 L58 7 L62 21 L72 14 L64 30 Z" fill="#ef4444" stroke="#111827" stroke-width="2" stroke-linejoin="round" />
      </svg>
    `;
  }
};
