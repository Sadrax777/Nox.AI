export const picaPauCharacter = {
  id: 'pica-pau',
  name: 'Pica-Pau',
  role: 'Caos Cartunesco & Imprevisibilidade',
  sharedHub: null,
  aesthetics: {
    palette: {
      primary: '#ef4444',
      secondary: '#2563eb',
      dark: '#0f172a',
      accent: '#facc15',
      sceneBgTop: '#0f291e',
      sceneBgBottom: '#1e4d38'
    },
    silhouette: 'esguio-dinamico-cartunesco',
    features: [
      'topete vermelho volumoso com brilho e movimento',
      'plumagem azul cobalto com peito branco contrastante',
      'bico amarelo longo e expressivo',
      'olhar biruta cheio de energia imprevisível'
    ],
    moods: {
      idle: 'olhar-biruta',
      taunt: 'risada-caotica',
      care: 'pausa-inesperada'
    }
  },
  renderSprite() {
    return `
      <svg viewBox="0 0 180 220" class="nox-sprite sprite-picapau" aria-label="Personagem Pica-Pau">
        <defs>
          <radialGradient id="ppAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#facc15" stop-opacity="0.28" />
            <stop offset="100%" stop-color="#22c55e" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="ppBlue" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#3b82f6" />
            <stop offset="65%" stop-color="#1d4ed8" />
            <stop offset="100%" stop-color="#1e3a8a" />
          </linearGradient>
          <linearGradient id="ppCrest" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f87171" />
            <stop offset="55%" stop-color="#ef4444" />
            <stop offset="100%" stop-color="#b91c1c" />
          </linearGradient>
        </defs>

        <circle cx="90" cy="110" r="76" fill="url(#ppAura)" />
        <ellipse cx="90" cy="206" rx="36" ry="7" fill="rgba(5, 15, 10, 0.52)" />

        <!-- Penas da cauda -->
        <path d="M72 146 L52 178 L68 172 L64 190 L82 164 Z" fill="#0f172a" stroke="#020617" stroke-width="1.6" stroke-linejoin="round" />

        <!-- Pernas e pés amarelos -->
        <path d="M80 164 L76 196 L64 202 L86 202 L85 164 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round" />
        <path d="M98 164 L102 196 L114 202 L92 202 L93 164 Z" fill="#f59e0b" stroke="#0f172a" stroke-width="1.6" stroke-linejoin="round" />

        <!-- Corpo esguio azul -->
        <path
          d="M72 96 Q90 90 108 96 Q116 134 104 166 Q90 172 76 166 Q64 134 72 96 Z"
          fill="url(#ppBlue)"
          stroke="#0f172a"
          stroke-width="2"
        />
        <!-- Peito branco oval -->
        <ellipse cx="90" cy="132" rx="14" ry="25" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />

        <!-- Asas/Braços com luvas brancas -->
        <path d="M72 104 Q48 114 46 132 L58 136 Q64 122 74 116 Z" fill="url(#ppBlue)" stroke="#0f172a" stroke-width="1.8" />
        <circle cx="50" cy="136" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />

        <path d="M108 104 Q132 94 138 112 L126 118 Q120 108 106 114 Z" fill="url(#ppBlue)" stroke="#0f172a" stroke-width="1.8" />
        <circle cx="134" cy="114" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />

        <!-- Pescoço branco -->
        <rect x="83" y="82" width="14" height="16" rx="6" fill="#f8fafc" stroke="#0f172a" stroke-width="1.6" />

        <!-- Cabeça -->
        <circle cx="88" cy="62" r="24" fill="url(#ppBlue)" stroke="#0f172a" stroke-width="2" />
        <!-- Rosto / Bochecha branca -->
        <path d="M72 64 Q86 58 106 64 Q104 82 88 83 Q72 82 72 64 Z" fill="#f8fafc" />

        <!-- Bico longo amarelo -->
        <path
          d="M102 58 L148 64 L102 72 Q98 65 102 58 Z"
          fill="#facc15"
          stroke="#0f172a"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <path d="M104 66 L138 66" stroke="#b45309" stroke-width="1.5" stroke-linecap="round" />

        <!-- Olhos grandes expressivos -->
        <ellipse cx="85" cy="54" rx="8" ry="10" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
        <ellipse cx="99" cy="54" rx="7" ry="9" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
        <circle cx="87" cy="54" r="3.4" fill="#16a34a" />
        <circle cx="87" cy="54" r="1.8" fill="#0f172a" />
        <circle cx="100" cy="54" r="3" fill="#16a34a" />
        <circle cx="100" cy="54" r="1.6" fill="#0f172a" />

        <!-- Topete vermelho volumoso -->
        <path
          d="M66 46 Q48 26 68 32 Q62 14 82 28 Q86 10 96 29 Q108 18 104 38 Q90 34 66 46 Z"
          fill="url(#ppCrest)"
          stroke="#0f172a"
          stroke-width="2"
          stroke-linejoin="round"
        />
      </svg>
    `;
  }
};
