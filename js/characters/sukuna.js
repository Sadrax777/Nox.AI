export const sukunaCharacter = {
  id: 'sukuna',
  name: 'Sukuna',
  role: 'Pressão & Domínio Absoluto',
  sharedHub: 'ilha-dupla',
  aesthetics: {
    palette: {
      primary: '#e11d48',     // Carmesim / marcas e energia
      secondary: '#fbcfe8',   // Cabelo rosado/claro marcante
      dark: '#18090e',        // Sombras pesadas do domínio
      accent: '#fb7185',
      sceneBgTop: '#16050a',
      sceneBgBottom: '#3b0a18'
    },
    silhouette: 'postura-imponente-firme',
    features: [
      'cabelo espetado voltado pra trás/cima',
      'marcas escuras/avermelhadas no rosto e corpo',
      'olhar frio, afiado e dominante',
      'clima denso, sombrio e ameaçador'
    ],
    moods: {
      idle: 'sorriso-cortante',
      taunt: 'pressao-pura',
      care: 'sobriedade-firme'
    }
  },
  renderSprite() {
    return `
      <svg viewBox="0 0 120 140" class="nox-sprite sprite-sukuna" aria-label="Bonequinho do Sukuna">
        <ellipse cx="60" cy="130" rx="28" ry="6" fill="rgba(225, 29, 72, 0.32)" />
        <!-- Corpo / Manto escuro -->
        <path d="M40 64 L80 64 L85 108 L35 108 Z" fill="#18090e" stroke="#e11d48" stroke-width="2" />
        <!-- Marcas no torso -->
        <path d="M48 76 H56 M64 76 H72 M49 86 H55 M65 86 H71" stroke="#e11d48" stroke-width="2" stroke-linecap="round" />
        <!-- Braços firmes -->
        <path d="M40 70 L26 94" stroke="#18090e" stroke-width="9" stroke-linecap="round" />
        <path d="M80 70 L94 94" stroke="#18090e" stroke-width="9" stroke-linecap="round" />
        <!-- Pernas -->
        <rect x="44" y="106" width="12" height="20" rx="4" fill="#18090e" />
        <rect x="64" y="106" width="12" height="20" rx="4" fill="#18090e" />
        <!-- Cabeça -->
        <circle cx="60" cy="41" r="19" fill="#fad7c8" stroke="#18090e" stroke-width="2" />
        <!-- Marcas faciais e olhos afiados -->
        <path d="M45 36 L52 38 M68 38 L75 36 M47 45 L53 46 M67 46 L73 45" stroke="#e11d48" stroke-width="1.8" stroke-linecap="round" />
        <polygon points="48,39 55,41 49,43" fill="#e11d48" />
        <polygon points="72,39 65,41 71,43" fill="#e11d48" />
        <!-- Sorriso confiante/afiado -->
        <path d="M51 51 Q60 56 69 50" stroke="#18090e" stroke-width="2.4" stroke-linecap="round" fill="none" />
        <!-- Cabelo espetado -->
        <path d="M40 34 L33 20 L47 23 L52 10 L61 20 L70 11 L74 23 L87 20 L80 35 Q60 25 40 34 Z" fill="#f9a8d4" stroke="#be123c" stroke-width="1.5" />
      </svg>
    `;
  }
};
