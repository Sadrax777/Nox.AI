export const gojoCharacter = {
  id: 'gojo',
  name: 'Gojo',
  role: 'Domínio & Deboche',
  sharedHub: 'ilha-dupla',
  aesthetics: {
    palette: {
      primary: '#38bdf8',     // Azul infinito / olhos
      secondary: '#f8fafc',   // Cabelo branco / luz
      dark: '#0f172a',        // Uniforme escuro
      accent: '#7dd3fc',
      sceneBgTop: '#0b192c',
      sceneBgBottom: '#16324f'
    },
    silhouette: 'postura-relaxada-alta',
    features: [
      'cabelo branco espetado e leve',
      'venda escura ou olhar azul brilhante',
      'gola alta escura com postura folgada',
      'sensação de espaço aberto e leveza'
    ],
    moods: {
      idle: 'sorriso-debochado',
      taunt: 'olhar-provocador',
      care: 'calma-presente'
    }
  },
  renderSprite() {
    return `
      <svg viewBox="0 0 120 140" class="nox-sprite sprite-gojo" aria-label="Bonequinho do Gojo">
        <ellipse cx="60" cy="130" rx="26" ry="6" fill="rgba(56, 189, 248, 0.25)" />
        <!-- Corpo / Uniforme escuro -->
        <rect x="42" y="64" width="36" height="44" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
        <rect x="54" y="64" width="12" height="14" rx="3" fill="#1e293b" />
        <!-- Braços em postura solta -->
        <path d="M42 70 Q28 84 32 100" stroke="#0f172a" stroke-width="9" stroke-linecap="round" fill="none" />
        <path d="M78 70 Q92 82 88 98" stroke="#0f172a" stroke-width="9" stroke-linecap="round" fill="none" />
        <!-- Pernas -->
        <rect x="45" y="106" width="11" height="20" rx="5" fill="#0f172a" />
        <rect x="64" y="106" width="11" height="20" rx="5" fill="#0f172a" />
        <!-- Cabeça -->
        <circle cx="60" cy="40" r="19" fill="#fde6d8" stroke="#0f172a" stroke-width="2" />
        <!-- Faixa / Venda -->
        <rect x="41" y="34" width="38" height="9" rx="4" fill="#090d16" />
        <circle cx="60" cy="38.5" r="2.5" fill="#38bdf8" />
        <!-- Sorriso confiante -->
        <path d="M52 50 Q60 56 69 49" stroke="#0f172a" stroke-width="2.4" stroke-linecap="round" fill="none" />
        <!-- Cabelo branco espetado -->
        <path d="M39 35 L34 22 L46 25 L48 13 L58 22 L64 11 L69 23 L81 17 L76 29 L85 33 L75 36 Q60 27 39 35 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5" />
      </svg>
    `;
  }
};
