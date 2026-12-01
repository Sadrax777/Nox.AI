export const gojoCharacter = {
  id: 'gojo',
  name: 'Gojo',
  role: 'Domínio & Deboche',
  sharedHub: 'ilha-dupla',
  aesthetics: {
    palette: {
      primary: '#38bdf8',
      secondary: '#f8fafc',
      dark: '#090d16',
      accent: '#7dd3fc',
      sceneBgTop: '#081526',
      sceneBgBottom: '#132d4a'
    },
    silhouette: 'alto-esguio-postura-relaxada',
    features: [
      'mechas brancas com caimento leve e sombreado',
      'venda escura com brilho azul do Infinito',
      'uniforme escuro de gola alta com zíper e dobras',
      'postura relaxada com mãos no bolso e aura azul'
    ],
    moods: {
      idle: 'sorriso-debochado',
      taunt: 'olhar-provocador',
      care: 'calma-presente'
    }
  },
  renderSprite() {
    return `
      <svg viewBox="0 0 180 220" class="nox-sprite sprite-gojo" aria-label="Personagem Gojo">
        <defs>
          <radialGradient id="gojoAura" cx="50%" cy="45%" r="50%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.36" />
            <stop offset="70%" stop-color="#0284c7" stop-opacity="0.08" />
            <stop offset="100%" stop-color="#0284c7" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="gojoCoat" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e293b" />
            <stop offset="50%" stop-color="#0f172a" />
            <stop offset="100%" stop-color="#060911" />
          </linearGradient>
          <linearGradient id="gojoHair" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffffff" />
            <stop offset="65%" stop-color="#e2e8f0" />
            <stop offset="100%" stop-color="#94a3b8" />
          </linearGradient>
          <linearGradient id="gojoSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#ffedd5" />
            <stop offset="100%" stop-color="#fed7aa" />
          </linearGradient>
        </defs>

        <!-- Aura do Infinito e sombra no chão -->
        <circle cx="90" cy="105" r="78" fill="url(#gojoAura)" />
        <ellipse cx="90" cy="206" rx="40" ry="8" fill="rgba(2, 6, 23, 0.55)" />

        <!-- Pernas com caimento da calça -->
        <path d="M72 142 L68 198 L82 198 L87 148 Z" fill="#090d16" stroke="#1e293b" stroke-width="1.4" />
        <path d="M108 142 L112 198 L98 198 L93 148 Z" fill="#090d16" stroke="#1e293b" stroke-width="1.4" />
        <!-- Sapatos escuros -->
        <path d="M64 196 Q74 193 84 198 L84 204 L62 204 Z" fill="#020617" />
        <path d="M116 196 Q106 193 96 198 L96 204 L118 204 Z" fill="#020617" />

        <!-- Tronco / Casaco gola alta com dobras -->
        <path
          d="M58 84 Q90 78 122 84 L116 146 Q90 151 64 146 Z"
          fill="url(#gojoCoat)"
          stroke="#38bdf8"
          stroke-width="1.2"
          stroke-opacity="0.45"
        />
        <!-- Linha central e zíper metálico -->
        <line x1="90" y1="84" x2="90" y2="147" stroke="#334155" stroke-width="1.8" />
        <circle cx="90" cy="92" r="2" fill="#94a3b8" />
        <circle cx="90" cy="104" r="1.6" fill="#64748b" />
        <!-- Dobras naturais no tecido -->
        <path d="M70 105 Q78 112 73 125" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round" />
        <path d="M110 105 Q102 112 107 125" stroke="#1e293b" stroke-width="1.6" fill="none" stroke-linecap="round" />

        <!-- Braços dobrados com mãos nos bolsos -->
        <path
          d="M58 86 Q44 106 52 126 L68 134 L72 124 L60 116 Q56 104 64 94 Z"
          fill="url(#gojoCoat)"
          stroke="#1e293b"
          stroke-width="1.3"
        />
        <path
          d="M122 86 Q136 106 128 126 L112 134 L108 124 L120 116 Q124 104 116 94 Z"
          fill="url(#gojoCoat)"
          stroke="#1e293b"
          stroke-width="1.3"
        />

        <!-- Pescoço e Gola Alta -->
        <rect x="83" y="68" width="14" height="14" rx="4" fill="url(#gojoSkin)" />
        <path d="M76 74 Q90 78 104 74 L106 87 Q90 91 74 87 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="1.2" stroke-opacity="0.6" />

        <!-- Rosto com maxilar definido -->
        <path
          d="M68 42 Q68 24 90 24 Q112 24 112 42 Q112 60 90 71 Q68 60 68 42 Z"
          fill="url(#gojoSkin)"
          stroke="#cbd5e1"
          stroke-width="0.8"
        />
        <!-- Orelhas -->
        <path d="M68 43 Q63 44 65 51 Q67 55 70 53" fill="#fed7aa" />
        <path d="M112 43 Q117 44 115 51 Q113 55 110 53" fill="#fed7aa" />

        <!-- Venda preta estilizada com reflexo azul -->
        <path d="M67 37 Q90 34 113 37 L112 49 Q90 47 68 49 Z" fill="#05070d" />
        <path d="M72 40 Q90 38 108 40" stroke="#38bdf8" stroke-width="1.2" stroke-opacity="0.55" fill="none" />
        <!-- Brilho sutil dos Seis Olhos sob a venda -->
        <ellipse cx="81" cy="43" rx="4.5" ry="1.8" fill="#38bdf8" opacity="0.65" />
        <ellipse cx="99" cy="43" rx="4.5" ry="1.8" fill="#38bdf8" opacity="0.65" />

        <!-- Sorriso confiante / debochado -->
        <path d="M81 58 Q90 64 100 57" stroke="#7c2d12" stroke-width="2.1" stroke-linecap="round" fill="none" />
        <path d="M86 62 Q90 64 94 62" stroke="#fdba74" stroke-width="1.2" fill="none" />

        <!-- Cabelo branco em mechas naturais e fluidas (sem coroa artificial) -->
        <g fill="url(#gojoHair)" stroke="#94a3b8" stroke-width="1" stroke-linejoin="round">
          <!-- Camada traseira volumosa -->
          <path d="M64 42 Q56 26 70 16 Q82 8 96 10 Q114 12 118 28 Q123 36 114 44 Q108 30 90 29 Q72 30 64 42 Z" />
          <!-- Mechas superiores leves -->
          <path d="M72 22 Q76 9 86 14 Q81 20 82 26 Z" />
          <path d="M84 18 Q92 6 100 13 Q94 19 93 26 Z" />
          <path d="M96 20 Q106 10 112 19 Q104 22 101 28 Z" />
          <!-- Franja leve caindo sobre a venda -->
          <path d="M68 35 Q73 24 80 37 Q75 35 71 38 Z" />
          <path d="M79 34 Q86 22 92 37 Q86 35 82 37 Z" />
          <path d="M91 34 Q98 23 105 37 Q99 35 94 37 Z" />
          <path d="M103 35 Q110 25 114 38 Q109 36 105 38 Z" />
        </g>

        <!-- Partículas flutuantes de energia azul -->
        <circle cx="44" cy="64" r="2.4" fill="#7dd3fc" opacity="0.85" />
        <circle cx="136" cy="56" r="2" fill="#38bdf8" opacity="0.75" />
        <circle cx="140" cy="118" r="1.8" fill="#bae6fd" opacity="0.7" />
      </svg>
    `;
  }
};
