(() => {
  // ===== DETECÇÃO DE PLATAFORMA (ANDROID / IOS / DESKTOP) =====
  const ua = navigator.userAgent || "";
  const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);
  const platformName = isIOS ? "iOS (Micro-Tremor)" : isAndroid ? "Android (Vibração)" : "Web / Desktop";

  document.body.classList.add(isIOS ? "platform-ios" : isAndroid ? "platform-android" : "platform-web");
  const platformBadge = document.getElementById("platform-badge");
  if (platformBadge) platformBadge.textContent = platformName;

  // ===== LIMITADOR MÉDIO (PREPARADO PARA COBRANÇA FUTURA) =====
  const LIMIT_CONFIG = {
    chats: { label: "Conversas", max: 8 },
    audioDownloads: { label: "Downloads de Áudio", max: 5 },
    games: { label: "Partidas de Jogos", max: 6 },
    skins: { label: "Trocas de Roupa", max: 3 },
    specialActions: { label: "Ações Especiais", max: 6 }
  };

  const usageState = {
    unlockedFuturePass: false,
    counts: {
      chats: 0,
      audioDownloads: 0,
      games: 0,
      skins: 0,
      specialActions: 0
    }
  };

  function checkAndConsumeQuota(key) {
    if (usageState.unlockedFuturePass) return true;
    const rule = LIMIT_CONFIG[key];
    if (!rule) return true;

    if (usageState.counts[key] >= rule.max) {
      triggerHaptic("warn");
      showLimitNotice(key, rule.label, rule.max);
      return false;
    }
    usageState.counts[key] += 1;
    return true;
  }

  function showLimitNotice(key, label, max) {
    const msg = `Limite médio atingido em ${label} (${max} por sessão). Função pronta para desbloqueio futuro.`;
    const out = document.getElementById("speech-output");
    if (!out) return;

    out.innerHTML = `
      <div>${msg}</div>
      <div class="limit-banner">
        <span>🔒 Limite: ${max}/${max} (${key})</span>
        <button id="btn-future-unlock" class="btn btn-small btn-accent" type="button">Desbloquear (Futuro)</button>
      </div>
    `;

    const btnUnlock = document.getElementById("btn-future-unlock");
    if (btnUnlock) {
      btnUnlock.addEventListener("click", () => {
        usageState.unlockedFuturePass = true;
        speakText("Modo de teste liberado para esta sessão. Quando conectar o sistema de cobrança, este botão puxa o pagamento.");
        out.textContent = "Acesso liberado para teste local. Integração financeira ficará aqui no futuro.";
      });
    }
  }

  // ===== FEEDBACK TÁTIL: VIBRAÇÃO NO ANDROID / MICRO-TREMOR NO IOS =====
  function triggerHaptic(intensity = "medium") {
    if (isAndroid && typeof navigator.vibrate === "function") {
      const pattern = intensity === "heavy" ? [45, 25, 65] : intensity === "warn" ? [30, 30, 30] : 28;
      navigator.vibrate(pattern);
    } else if (isIOS) {
      const stage = document.getElementById("stage-canvas") || document.getElementById("app");
      if (stage) {
        stage.classList.remove("ios-micro-shake");
        void stage.offsetWidth;
        stage.classList.add("ios-micro-shake");
      }
    }
  }

  // ===== TRILHA SONORA SUAVE POR ILHA (WEB AUDIO API SEM ARQUIVO EXTERNO) =====
  let audioCtx = null;
  let bgmTimer = null;
  let bgmEnabled = true;

  function stopBgm() {
    if (bgmTimer) {
      clearInterval(bgmTimer);
      bgmTimer = null;
    }
  }

  function startBgmForIsland(baseFreq = 196) {
    stopBgm();
    if (!bgmEnabled) return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const notes = [baseFreq, baseFreq * 1.25, baseFreq * 1.5, baseFreq * 1.125];
      let idx = 0;

      bgmTimer = setInterval(() => {
        if (!bgmEnabled || !audioCtx) return;
        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(notes[idx % notes.length], now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(0.022, now + 0.25);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.55);

        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + 1.6);
        idx += 1;
      }, 1700);
    } catch (_) {
      // Ignora caso o navegador bloqueie áudio antes de interação
    }
  }

  // ===== VOZ PADRÃO GRAVE MASCULINA + DOWNLOAD DIRETO DE ÁUDIO =====
  let lastSpokenLine = "Toque na tela ou fale comigo.";

  function speakText(text, customPitch = 0.72) {
    lastSpokenLine = text;
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "pt-BR";
    utter.pitch = Math.max(0.45, Math.min(1.0, customPitch));
    utter.rate = 0.98;

    const voices = window.speechSynthesis.getVoices();
    const ptVoices = voices.filter((v) => /pt/i.test(v.lang));
    const maleHint = ptVoices.find((v) => /daniel|felipe|ricardo|male|homem|br/i.test(v.name));
    if (maleHint) utter.voice = maleHint;
    else if (ptVoices[0]) utter.voice = ptVoices[0];

    window.speechSynthesis.speak(utter);
  }

  function downloadCurrentSpeechAudio(charName) {
    if (!checkAndConsumeQuota("audioDownloads")) return;
    triggerHaptic("light");

    const sampleRate = 16000;
    const durationSec = Math.min(4.5, Math.max(1.2, lastSpokenLine.length * 0.04));
    const numSamples = Math.floor(sampleRate * durationSec);
    const buffer = new ArrayBuffer(44 + numSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + numSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, numSamples * 2, true);

    for (let i = 0; i < numSamples; i++) {
      const t = i / sampleRate;
      const env = Math.sin(Math.min(1, t / durationSec) * Math.PI);
      const wave = Math.sin(2 * Math.PI * 115 * t) * 0.55 + Math.sin(2 * Math.PI * 230 * t) * 0.2;
      const sample = Math.max(-1, Math.min(1, wave * env * 0.45));
      view.setInt16(44 + i * 2, sample * 0x7fff, true);
    }

    const blob = new Blob([buffer], { type: "audio/wav" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const slug = (charName || "personagem").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    a.download = `${slug}-voz-grave.wav`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2500);

    const statusTag = document.getElementById("audio-status-tag");
    if (statusTag) {
      statusTag.textContent = "Baixado!";
      setTimeout(() => { statusTag.textContent = "Pronto"; }, 1800);
    }
  }

  // ===== 19 ILHAS / 20 PERSONAGENS (ANJINHO & DIABINHO DIVIDEM O PARAÍSO) =====
  const ISLANDS = [
    {
      id: "luffy",
      name: "Luffy",
      islandTitle: "Ilha do Chapéu de Palha",
      emoji: "🏴‍☠️",
      pitch: 0.78,
      bgmFreq: 220,
      themeBg: "linear-gradient(180deg, #0284c7 0%, #1d4ed8 55%, #0f172a 100%)",
      preview: "Estica tudo, puxa a tela sem pensar duas vezes e topa qualquer aventura na hora.",
      about: "Capitão elástico de energia inesgotável. Adora carne, faz besteira rindo e quebra a própria tela sem querer.",
      tapLine: "Ei! Não aperta aí que faz cócegas no meu braço esticado!",
      items: ["🍖 Pedaço de Carne", "👒 Chapéu", "⚓ Âncora"],
      skins: [
        { name: "Padrão", emoji: "🏴‍☠️", free: true },
        { name: "Gear Sol", emoji: "☀️", free: true },
        { name: "Traje de Gala", emoji: "🎩", free: false }
      ],
      games: [
        { title: "Mira do Estilingue", desc: "Acerte o alvo antes que o vento mude." },
        { title: "Caça ao Tesouro", desc: "Escolha o baú certo no mapa da ilha." },
        { title: "Banquete Rápido", desc: "Pegue a carne certa sem deixar cair." }
      ]
    },
    {
      id: "gojo",
      name: "Gojo",
      islandTitle: "Ilha do Infinito",
      emoji: "😎",
      pitch: 0.72,
      bgmFreq: 261.63,
      themeBg: "linear-gradient(180deg, #0369a1 0%, #312e81 60%, #090d16 100%)",
      preview: "Bloqueia seu toque no ar com aura azul e responde tudo no deboche absoluto.",
      about: "O mais forte com o Infinito ativo. Nada encosta nele de verdade sem permissão.",
      tapLine: "Opa, você tentou encostar? O Infinito barrou seu dedo a dois milímetros.",
      items: ["🕶️ Óculos Escuros", "🍬 Doce Raro", "🔵 Orbe Azul"],
      skins: [
        { name: "Venda Preta", emoji: "😎", free: true },
        { name: "Olhos Seis", emoji: "🧿", free: true },
        { name: "Casual Escuro", emoji: "🧥", free: false }
      ],
      games: [
        { title: "Teste do Infinito", desc: "Tente encostar quando a barreira piscar." },
        { title: "Acerto em 0,2s", desc: "Reaja rápido ao sinal luminoso." },
        { title: "Quiz do Mais Forte", desc: "Responda antes do tempo estourar." }
      ]
    },
    {
      id: "sukuna",
      name: "Sukuna",
      islandTitle: "Santuário Maldito",
      emoji: "👹",
      pitch: 0.58,
      bgmFreq: 130.81,
      themeBg: "linear-gradient(180deg, #4c0519 0%, #881337 50%, #14050a 100%)",
      preview: "Presença imponente, olhar cortante e respostas diretas sem paciência pra enrolação.",
      about: "Rei das Maldições. Fala pouco, observa tudo e mede quem merece atenção.",
      tapLine: "Abaixe o tom. Você está diante de uma presença que não pede licença.",
      items: ["🗡️ Lâmina Oculta", "🕯️ Incenso Negro", "🏺 Relíquia"],
      skins: [
        { name: "Rei Antigo", emoji: "👹", free: true },
        { name: "Manto Carmesim", emoji: "🩸", free: false },
        { name: "Sombras do Domínio", emoji: "⛩️", free: false }
      ],
      games: [
        { title: "Corte no Tempo Certo", desc: "Pare a barra bem no centro." },
        { title: "Ritual das Sombras", desc: "Encontre o símbolo oculto." },
        { title: "Duelo de Respostas", desc: "Escolha a frase mais firme." }
      ]
    },
    {
      id: "deadpool",
      name: "Deadpool",
      islandTitle: "Ilha da Quarta Parede",
      emoji: "🤡",
      pitch: 0.74,
      bgmFreq: 246.94,
      themeBg: "linear-gradient(180deg, #7f1d1d 0%, #1e1b4b 65%, #09090b 100%)",
      preview: "Sabe que tá dentro de um site, zoa o botão de baixar áudio e não leva nada a sério.",
      about: "Mercenário tagarela que comenta até a barra de rolagem e os botões da tela.",
      tapLine: "Ei, você viu o botão verde gigante de baixar áudio aí embaixo? Bem chamativo, né?",
      items: ["🌮 Chimichanga", "⚔️ Katana Dupla", "🎬 Roteiro Rasgado"],
      skins: [
        { name: "Vermelho Clássico", emoji: "🤡", free: true },
        { name: "Modo Festa", emoji: "🎉", free: true },
        { name: "Noir Mercenário", emoji: "🕶️", free: false }
      ],
      games: [
        { title: "Quebra de Roteiro", desc: "Descubra qual fala foge do script." },
        { title: "Chuva de Tacos", desc: "Pegue os tacos sem deixar cair." },
        { title: "Piada Rápida", desc: "Complete o punchline antes do tempo." }
      ]
    },
    {
      id: "coringa",
      name: "Coringa",
      islandTitle: "Circo do Caos",
      emoji: "🃏",
      pitch: 0.68,
      bgmFreq: 185.0,
      themeBg: "linear-gradient(180deg, #3b0764 0%, #14532d 65%, #09090b 100%)",
      preview: "Riso imprevisível, reviravoltas em cada frase e jogos cheios de pegadinha.",
      about: "Mestre do improviso e das charadas. Transforma qualquer pergunta num jogo mental.",
      tapLine: "Achei que ia ser sério? A graça começa justamente quando o plano sai do trilho.",
      items: ["🃏 Carta Coringa", "🎩 Cartola Roxa", "💐 Flor Borrifadora"],
      skins: [
        { name: "Terno Roxo", emoji: "🃏", free: true },
        { name: "Noite de Gala", emoji: "🎭", free: false },
        { name: "Caos Neon", emoji: "💚", free: false }
      ],
      games: [
        { title: "Qual Carta Mente?", desc: "Escolha a carta que diz a verdade." },
        { title: "Charada do Palco", desc: "Resolva a pista em 3 toques." },
        { title: "Riso no Escuro", desc: "Ache o botão certo antes do susto." }
      ]
    },
    {
      id: "vader",
      name: "Darth Vader",
      islandTitle: "Estação Sombria",
      emoji: "🖤",
      pitch: 0.52,
      bgmFreq: 110.0,
      themeBg: "linear-gradient(180deg, #18181b 0%, #450a0a 65%, #050507 100%)",
      preview: "Respiração pesada, postura solene e autoridade fria em cada palavra.",
      about: "Senhor sombrio de voz grave e presença absoluta. Poucas palavras, peso máximo.",
      tapLine: "Sua curiosidade é notável. Mas o caminho exige disciplina.",
      items: ["🔴 Sabre Rubro", "🛰️ Sinal Imperial", "🪨 Pedra Vulcânica"],
      skins: [
        { name: "Armadura Clássica", emoji: "🖤", free: true },
        { name: "Brasas de Mustafar", emoji: "🔥", free: false },
        { name: "Comandante Galáctico", emoji: "🌌", free: false }
      ],
      games: [
        { title: "Pulso da Força", desc: "Alinhe o núcleo de energia." },
        { title: "Desvio de Lasers", desc: "Mude de faixa na hora certa." },
        { title: "Comando Imperial", desc: "Siga a sequência exata." }
      ]
    },
    {
      id: "trevor",
      name: "Trevor",
      islandTitle: "Deserto de Blaine",
      emoji: "🧨",
      pitch: 0.64,
      bgmFreq: 146.83,
      themeBg: "linear-gradient(180deg, #9a3412 0%, #78350f 60%, #1c1917 100%)",
      preview: "Pavio curto, humor cru de estrada e zero paciência com frescura.",
      about: "Imprevisível do deserto. Fala sem filtro e reage na base do impulso.",
      tapLine: "Calma aí, parceiro! Mexeu na tela como se fosse de graça.",
      items: ["🛢️ Galão Vermelho", "🚁 Chave de Heli", "🥩 Churrasco de Estrada"],
      skins: [
        { name: "Regata do Deserto", emoji: "🧨", free: true },
        { name: "Piloto Insano", emoji: "✈️", free: true },
        { name: "Terno Improvisado", emoji: "👔", free: false }
      ],
      games: [
        { title: "Pouso no Deserto", desc: "Acerte a pista sem bater." },
        { title: "Entrega Expressa", desc: "Leve a carga antes do tempo." },
        { title: "Pavio Curto", desc: "Desarme antes da contagem zerar." }
      ]
    },
    {
      id: "cj",
      name: "CJ",
      islandTitle: "Bairro de Grove",
      emoji: "🚲",
      pitch: 0.67,
      bgmFreq: 164.81,
      themeBg: "linear-gradient(180deg, #15803d 0%, #1e3a8a 65%, #090d16 100%)",
      preview: "Malandragem de rua, foco nos corres e respostas diretas no papo.",
      about: "Clássico das ruas. Sabe se virar em qualquer situação e não deixa ninguém passar pra trás.",
      tapLine: "E aí, mano! Chegou na área agora — bora ver qual é a missão.",
      items: ["🚲 Bicicleta", " spray Verde", "💵 Nota de Respeito"],
      skins: [
        { name: "Camisa Branca", emoji: "🚲", free: true },
        { name: "Verde Grove", emoji: "🌿", free: true },
        { name: "Jaqueta de Corrida", emoji: "🏁", free: false }
      ],
      games: [
        { title: "Corrida de Bike", desc: "Mantenha o ritmo nas curvas." },
        { title: "Respeito do Bairro", desc: "Escolha a resposta mais esperta." },
        { title: "Fuga na Rua", desc: "Desvie dos obstáculos no caminho." }
      ]
    },
    {
      id: "sparrow",
      name: "Jack Sparrow",
      islandTitle: "Porto das Marés",
      emoji: "🏴‍☠️",
      pitch: 0.71,
      bgmFreq: 196.0,
      themeBg: "linear-gradient(180deg, #0f766e 0%, #1e293b 65%, #090d16 100%)",
      preview: "Ginga imprevisível, bússola que aponta pro que você mais quer e papo cheio de curva.",
      about: "Pirata excêntrico que sempre parece tropeçar mas acerta o rumo no último segundo.",
      tapLine: "Por que o rumo tá balançando? Ah, sim... é a bússola apontando pra sua ideia.",
      items: ["🧭 Bússola Maluca", "🍾 Garrafa Misteriosa", "💰 Moeda Amaldiçoada"],
      skins: [
        { name: "Capitão das Marés", emoji: "🧭", free: true },
        { name: "Corsário Noturno", emoji: "🌙", free: false },
        { name: "Rei dos Mares", emoji: "👑", free: false }
      ],
      games: [
        { title: "Rumo da Bússola", desc: "Siga a seta que muda de lado." },
        { title: "Duelo de Espadas", desc: "Apare ou ataque no tempo certo." },
        { title: "Cofre do Porto", desc: "Descubra a combinação." }
      ]
    },
    {
      id: "picapau",
      name: "Pica-Pau",
      islandTitle: "Bosque das Risadas",
      emoji: "🐦",
      pitch: 0.85,
      bgmFreq: 293.66,
      themeBg: "linear-gradient(180deg, #0284c7 0%, #15803d 65%, #111827 100%)",
      preview: "Travessura pura, risada marcante e pegadinhas rápidas que pegam qualquer um de surpresa.",
      about: "Apressado, criativo e dono de planos malucos que dão certo no improviso.",
      tapLine: "Hehehe! Achou que ia ser fácil me pegar na tela? Olha o próximo truque!",
      items: ["🪵 Tora de Madeira", "🥜 Amendoim", "🔔 Sino da Pegadinha"],
      skins: [
        { name: "Clássico do Bosque", emoji: "🐦", free: true },
        { name: "Detetive Maluco", emoji: "🕵️", free: true },
        { name: "Astro do Palco", emoji: "⭐", free: false }
      ],
      games: [
        { title: "Pegadinha na Árvore", desc: "Acerte antes que ele mude de galho." },
        { title: "Martelada Certa", desc: "Toque só no alvo marcado." },
        { title: "Fuga da Armadilha", desc: "Ache a saída em 3 tentativas." }
      ]
    },
    {
      id: "levi",
      name: "Levi",
      islandTitle: "Cidadela das Lâminas",
      emoji: "🗡️",
      pitch: 0.62,
      bgmFreq: 174.61,
      themeBg: "linear-gradient(180deg, #1e293b 0%, #334155 60%, #090d16 100%)",
      preview: "Frio, preciso, obcecado por limpeza e eficiência — zero espaço pra desleixo.",
      about: "Capitão de reflexos afiados. Fala curto, direto e cobra atenção total.",
      tapLine: "Você deixou marca de dedo na tela. Limpe isso e vá direto ao ponto.",
      items: ["🍵 Chá Quente", "⚔️ Lâmina Limpa", "🧣 Lenço Branco"],
      skins: [
        { name: "Tropa de Exploração", emoji: "🗡️", free: true },
        { name: "Farda Limpa", emoji: "🧼", free: true },
        { name: "Sombras da Muralha", emoji: "🌫️", free: false }
      ],
      games: [
        { title: "Corte Relâmpago", desc: "Toque no instante exato do brilho." },
        { title: "Precisão Cirúrgica", desc: "Não erre nenhum alvo." },
        { title: "Hora do Chá", desc: "Mantenha a xícara equilibrada." }
      ]
    },
    {
      id: "itachi",
      name: "Itachi",
      islandTitle: "Eclipse dos Corvos",
      emoji: "🐦‍⬛",
      pitch: 0.6,
      bgmFreq: 155.56,
      themeBg: "linear-gradient(180deg, #450a0a 0%, #18181b 65%, #050507 100%)",
      preview: "Calmo, enigmático e profundo — cada frase carrega peso e dupla leitura.",
      about: "Estrategista silencioso. Observa além da superfície e responde com serenidade.",
      tapLine: "O que você vê na tela é apenas o reflexo do que escolheu perguntar.",
      items: ["🪶 Pena de Corvo", "🍡 Dango Doce", "🔴 Olho Escarlate"],
      skins: [
        { name: "Manto com Nuvens", emoji: "🐦‍⬛", free: true },
        { name: "Luz do Eclipse", emoji: "🌑", free: false },
        { name: "Vigilante Silencioso", emoji: "🕯️", free: false }
      ],
      games: [
        { title: "Ilusão ou Realidade?", desc: "Descubra qual pista é real." },
        { title: "Voo dos Corvos", desc: "Conte os corvos antes que sumam." },
        { title: "Caminho do Eclipse", desc: "Escolha a porta certa." }
      ]
    },
    {
      id: "finn",
      name: "Finn",
      islandTitle: "Terra de Ooo (Espada)",
      emoji: "⚔️",
      pitch: 0.77,
      bgmFreq: 261.63,
      themeBg: "linear-gradient(180deg, #0ea5e9 0%, #22c55e 65%, #0f172a 100%)",
      preview: "Coragem pura, espírito heróico e vontade de encarar qualquer missão na hora.",
      about: "Aventureiro destemido de coração grande. Nunca foge de um desafio.",
      tapLine: "Hora de aventura! Qual é a missão que a gente vai encarar agora?",
      items: ["🗡️ Espada de Ouro", "🎒 Mochila de Herói", "🍎 Maçã da Trilha"],
      skins: [
        { name: "Gorro Clássico", emoji: "⚔️", free: true },
        { name: "Modo Herói", emoji: "🛡️", free: true },
        { name: "Explorador Cósmico", emoji: "🚀", free: false }
      ],
      games: [
        { title: "Salto da Masmorra", desc: "Passe pelos degraus no tempo." },
        { title: "Golpe de Espada", desc: "Acerte o alvo móvel." },
        { title: "Missão do Reino", desc: "Escolha o item certo da mochila." }
      ]
    },
    {
      id: "jake",
      name: "Jake",
      islandTitle: "Terra de Ooo (Elástico)",
      emoji: "🐶",
      pitch: 0.73,
      bgmFreq: 220.0,
      themeBg: "linear-gradient(180deg, #f59e0b 0%, #0284c7 65%, #0f172a 100%)",
      preview: "Manso, engraçado, estica pra qualquer lado e sempre tem um conselho de boa.",
      about: "Companheiro de todas as horas. Relaxado, criativo e bom de papo.",
      tapLine: "Relaxa, mano... dá pra esticar essa conversa até o outro lado do mapa.",
      items: ["🥪 Sanduíche Perfeito", "🎸 Viola", "🔑 Chave Esticada"],
      skins: [
        { name: "Amarelo Clássico", emoji: "🐶", free: true },
        { name: "Modo Sanduíche", emoji: "🥪", free: true },
        { name: "Músico Zen", emoji: "🎸", free: false }
      ],
      games: [
        { title: "Torre de Sanduíche", desc: "Empilhe os ingredientes no ritmo." },
        { title: "Ponte Elástica", desc: "Estique até alcançar a meta." },
        { title: "Acorde na Viola", desc: "Repita a sequência de notas." }
      ]
    },
    {
      id: "stitch",
      name: "Stitch",
      islandTitle: "Ilha Azul 626",
      emoji: "👽",
      pitch: 0.82,
      bgmFreq: 246.94,
      themeBg: "linear-gradient(180deg, #1d4ed8 0%, #06b6d4 65%, #090d16 100%)",
      preview: "Pequeno, forte pra caramba, curioso e cheio de energia bagunceira.",
      about: "Experimento azul de força absurda que aprende rápido e adora aprontar.",
      tapLine: "Ihihi! Tela azul legal! O que faz esse botão aqui?",
      items: ["🏄 Prancha", "🌺 Flor da Ilha", "⚡ Núcleo Azul"],
      skins: [
        { name: "Azul 626", emoji: "👽", free: true },
        { name: "Surfista da Praia", emoji: "🏄", free: true },
        { name: "Modo Turbo", emoji: "⚡", free: false }
      ],
      games: [
        { title: "Onda da Ilha", desc: "Surfe no tempo certo da onda." },
        { title: "Força Máxima", desc: "Toque rápido antes do tempo acabar." },
        { title: "Caça aos Plasma", desc: "Pegue os orbes azuis." }
      ]
    },
    {
      id: "cebolinha",
      name: "Cebolinha",
      islandTitle: "Rua do Limoeiro",
      emoji: "🌱",
      pitch: 0.84,
      bgmFreq: 277.18,
      themeBg: "linear-gradient(180deg, #16a34a 0%, #38bdf8 65%, #0f172a 100%)",
      preview: "Cheio de planos infalíveis que sempre dão errado no final, com aquele charme clássico.",
      about: "Estrategista mirim de cinco fios de cabelo. Sempre acha que o plano agora vai dar certo.",
      tapLine: "Tenho um plano infalível aqui... quer dizer, quase infalível!",
      items: ["📘 Caderno de Planos", "🧸 Coelhinho", "🍃 Folha da Rua"],
      skins: [
        { name: "Camiseta Verde", emoji: "🌱", free: true },
        { name: "General dos Planos", emoji: "🎖️", free: true },
        { name: "Detetive da Rua", emoji: "🔍", free: false }
      ],
      games: [
        { title: "Plano Infalível", desc: "Monte as 3 etapas sem falhar." },
        { title: "Fuga Rápida", desc: "Corra antes que o plano vire bagunça." },
        { title: "Pista da Rua", desc: "Ache o objeto escondido." }
      ]
    },
    {
      id: "aranha",
      name: "Homem-Aranha",
      islandTitle: "Horizonte das Teias",
      emoji: "🕷️",
      pitch: 0.76,
      bgmFreq: 233.08,
      themeBg: "linear-gradient(180deg, #991b1b 0%, #1e3a8a 65%, #090d16 100%)",
      preview: "Ágil, bem-humorado no meio do aperto e sempre soltando um comentário rápido.",
      about: "Herói urbano de reflexos rápidos. Solta piada até pendurado no alto.",
      tapLine: "Sentido aranha apitou aqui! Mandou bem no clique.",
      items: ["🕸️ Teia", "📷 Câmera", "🍕 Fatia de Pizza"],
      skins: [
        { name: "Clássico Rubro", emoji: "🕷️", free: true },
        { name: "Traje Noturno", emoji: "🌑", free: true },
        { name: "Armadura Dourada", emoji: "✨", free: false }
      ],
      games: [
        { title: "Balanço nas Alturas", desc: "Solte a teia no ponto ideal." },
        { title: "Sentido Aranha", desc: "Reaja ao aviso antes do impacto." },
        { title: "Foto Perfeita", desc: "Enquadre o alvo no centro." }
      ]
    },
    {
      id: "loki",
      name: "Loki",
      islandTitle: "Salão das Ilusões",
      emoji: "🪄",
      pitch: 0.66,
      bgmFreq: 196.0,
      themeBg: "linear-gradient(180deg, #064e3b 0%, #ca8a04 65%, #090d16 100%)",
      preview: "Astuto, teatral e mestre em enganar o olhar antes de mostrar a real intenção.",
      about: "Deus das travessuras e ilusões. Nunca entrega o jogo logo na primeira frase.",
      tapLine: "Acha mesmo que o Loki que você está vendo é o verdadeiro?",
      items: ["🪄 Cetro Místico", "🪞 Espelho Duplo", "👑 Chifres Dourados"],
      skins: [
        { name: "Verde e Ouro", emoji: "🪄", free: true },
        { name: "Príncipe de Asgard", emoji: "👑", free: false },
        { name: "Ilusão Sombria", emoji: "🪞", free: false }
      ],
      games: [
        { title: "Qual é a Ilusão?", desc: "Ache o Loki verdadeiro entre cópias." },
        { title: "Jogo de Espelhos", desc: "Siga o reflexo certo." },
        { title: "Truque do Cetro", desc: "Acerte a sequência mística." }
      ]
    },
    {
      id: "paraiso_dupla",
      name: "Anjinho & Diabinho",
      islandTitle: "Ilha do Paraíso",
      emoji: "😇",
      rivalEmoji: "😈",
      pitch: 0.65,
      bgmFreq: 293.66,
      themeBg: "linear-gradient(180deg, #fde68a 0%, #7c3aed 55%, #1e1b4b 100%)",
      preview: "Dois lados na mesma ilha: o guardião que aconselha e o tentador que morde o fruto místico.",
      about: "Anjinho e Diabinho dividem a Ilha do Paraíso com a árvore de frutos místicos. Debatem com metáforas e caem na briga quando o choque é grande.",
      tapLine: "Anjinho: Respire e escolha com sabedoria. Diabinho: Morde o fruto logo e vê o que acontece!",
      items: ["🕊️ Pena de Luz", "🔥 Tridente", "🍎 Fruto do Conhecimento"],
      skins: [
        { name: "Guardião & Tentador", emoji: "😇", rivalEmoji: "😈", free: true },
        { name: "Aurora & Abismo", emoji: "✨", rivalEmoji: "🖤", free: false }
      ],
      games: [
        { title: "Balança do Paraíso", desc: "Escolha entre prudência e ousadia." },
        { title: "Colheita do Fruto", desc: "Pegue o fruto antes que role treta." },
        { title: "Debate na Nuvem", desc: "Decida quem vence a rodada." }
      ]
    }
  ];

  // ===== ESTADO ATUAL =====
  let selectedIndex = 0;
  let activeIsland = ISLANDS[0];
  let activeSkinIndex = 0;
  let typingTimer = null;

  // ===== RENDERIZAÇÃO DO MAPA CIRCULAR RPG =====
  const orbitEl = document.getElementById("islands-orbit");
  const previewCard = document.getElementById("island-preview-card");
  const previewBadge = document.getElementById("preview-badge");
  const previewTitle = document.getElementById("preview-title");
  const previewTyped = document.getElementById("preview-typed-text");
  const previewAbout = document.getElementById("preview-about-box");

  function renderCircularMap() {
    if (!orbitEl) return;
    orbitEl.innerHTML = "";
    const total = ISLANDS.length;
    const radius = 136;

    ISLANDS.forEach((isl, idx) => {
      const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
      const tx = Math.cos(angle) * radius;
      const ty = Math.sin(angle) * radius;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "island-node" + (idx === selectedIndex ? " selected" : "");
      btn.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      btn.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      btn.innerHTML = `<span class="isl-emoji">${isl.emoji}</span><span class="isl-tag">${isl.name}</span>`;
      btn.addEventListener("click", () => selectIsland(idx, true));
      orbitEl.appendChild(btn);
    });

    rotateOrbitToSelected();
  }

  function rotateOrbitToSelected() {
    if (!orbitEl) return;
    const stepDeg = 360 / ISLANDS.length;
    const rot = -(selectedIndex * stepDeg);
    orbitEl.style.transform = `rotate(${rot}deg)`;
    const nodes = orbitEl.querySelectorAll(".island-node");
    nodes.forEach((n, i) => {
      n.classList.toggle("selected", i === selectedIndex);
      const angle = (i / ISLANDS.length) * Math.PI * 2 - Math.PI / 2;
      const tx = Math.cos(angle) * 136;
      const ty = Math.sin(angle) * 136;
      n.style.transform = `translate(-50%, -50%) translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px) rotate(${-rot}deg) scale(${i === selectedIndex ? 1.24 : 1})`;
    });
  }

  function typePreviewText(text) {
    if (typingTimer) clearInterval(typingTimer);
    if (!previewTyped) return;
    previewTyped.textContent = "";
    let i = 0;
    typingTimer = setInterval(() => {
      previewTyped.textContent += text.charAt(i);
      i += 1;
      if (i >= text.length) {
        clearInterval(typingTimer);
        typingTimer = null;
      }
    }, 22);
  }

  function selectIsland(idx, openPreview = true) {
    selectedIndex = (idx + ISLANDS.length) % ISLANDS.length;
    const isl = ISLANDS[selectedIndex];
    rotateOrbitToSelected();
    triggerHaptic("light");

    if (openPreview && previewCard) {
      previewCard.classList.remove("hidden");
      previewAbout.classList.add("hidden");
      previewBadge.textContent = isl.islandTitle.toUpperCase();
      previewTitle.textContent = `${isl.emoji} ${isl.name}`;
      typePreviewText(isl.preview);
    }
  }

  document.getElementById("btn-about-island")?.addEventListener("click", () => {
    const isl = ISLANDS[selectedIndex];
    if (!previewAbout) return;
    previewAbout.textContent = isl.about;
    previewAbout.classList.toggle("hidden");
  });

  document.getElementById("btn-next-island")?.addEventListener("click", () => {
    selectIsland(selectedIndex + 1, true);
  });

  document.getElementById("btn-play-island")?.addEventListener("click", () => {
    enterIsland(ISLANDS[selectedIndex]);
  });

  // ===== ENTRAR NA ILHA E ATUALIZAR ÍCONE / TÍTULO / TRILHA / ANIMAÇÃO =====
  function updateDynamicBrand(isl) {
    const titleEl = document.getElementById("dynamic-title");
    const faviconEl = document.getElementById("dynamic-favicon");
    if (titleEl) titleEl.textContent = `${isl.name} — ${isl.islandTitle}`;
    if (faviconEl) {
      faviconEl.href = `data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='85'>${encodeURIComponent(isl.emoji)}</text></svg>`;
    }
  }

  function enterIsland(isl) {
    activeIsland = isl;
    activeSkinIndex = 0;
    updateDynamicBrand(isl);

    document.getElementById("map-screen")?.classList.remove("active");
    document.getElementById("island-screen")?.classList.add("active");

    const stage = document.getElementById("stage-canvas");
    if (stage) {
      stage.style.setProperty("--theme-bg", isl.themeBg);
      stage.classList.remove("anim-luffy-slam", "anim-paradise-clash");
    }

    document.getElementById("active-char-avatar").textContent = isl.emoji;
    document.getElementById("active-char-name").textContent = isl.name;

    const skin = isl.skins[0] || { name: "Padrão", emoji: isl.emoji };
    document.getElementById("hero-emoji").textContent = skin.emoji;
    document.getElementById("hero-outfit").textContent = skin.name;

    const rivalActor = document.getElementById("rival-actor");
    const paradiseTree = document.getElementById("paradise-tree");
    if (isl.id === "paraiso_dupla") {
      rivalActor?.classList.remove("hidden");
      paradiseTree?.classList.remove("hidden");
      document.getElementById("rival-emoji").textContent = isl.rivalEmoji || "😈";
      document.getElementById("rival-outfit").textContent = "Tentador";
    } else {
      rivalActor?.classList.add("hidden");
      paradiseTree?.classList.add("hidden");
    }

    renderSceneItems(isl);
    startBgmForIsland(isl.bgmFreq);

    if (isl.id === "luffy") {
      playLuffyScreenSlam();
    } else if (isl.id === "paraiso_dupla") {
      playParadiseClash("Entrei na Ilha do Paraíso! O que você vai escolher?");
    } else {
      const entryLine = `${isl.name} entrou na cena: ${isl.tapLine}`;
      setSpeech(entryLine, isl.pitch);
    }
  }

  function setSpeech(text, pitch = 0.7) {
    const out = document.getElementById("speech-output");
    if (out) out.textContent = text;
    speakText(text, pitch);
  }

  // ===== ANIMAÇÕES ASSINATURA (LUFFY TELA / GOJO AURA / PARAÍSO TRETA) =====
  function playLuffyScreenSlam() {
    const stage = document.getElementById("stage-canvas");
    const stars = document.getElementById("stun-stars");
    stage?.classList.remove("anim-luffy-slam");
    void stage?.offsetWidth;
    stage?.classList.add("anim-luffy-slam");
    stars?.classList.remove("hidden");
    triggerHaptic("heavy");
    setSpeech("Ai carai, não era pra acontecer isso! Puxei a tela forte demais!", activeIsland.pitch);
    setTimeout(() => {
      stars?.classList.add("hidden");
    }, 1500);
  }

  function playGojoBarrier() {
    const barrier = document.getElementById("gojo-barrier");
    barrier?.classList.remove("hidden");
    triggerHaptic("medium");
    setSpeech("Aura azul ativa. Seu toque parou no Infinito antes de encostar!", activeIsland.pitch);
    setTimeout(() => {
      barrier?.classList.add("hidden");
    }, 1100);
  }

  function playParadiseClash(contextMsg = "") {
    const stage = document.getElementById("stage-canvas");
    stage?.classList.remove("anim-paradise-clash");
    void stage?.offsetWidth;
    stage?.classList.add("anim-paradise-clash");
    triggerHaptic("heavy");

    const line = contextMsg
      ? `${contextMsg} Anjinho: pensa bem no caminho! Diabinho: não, morde o fruto e sente o impacto!`
      : "Anjinho: isso é imprudência! Diabinho: é sabor e conhecimento! *treta no Paraíso*";
    setSpeech(line, activeIsland.pitch);
  }

  document.getElementById("hero-actor")?.addEventListener("click", () => {
    if (!checkAndConsumeQuota("specialActions")) return;
    if (activeIsland.id === "luffy") {
      playLuffyScreenSlam();
    } else if (activeIsland.id === "gojo") {
      playGojoBarrier();
    } else if (activeIsland.id === "paraiso_dupla") {
      playParadiseClash();
    } else {
      triggerHaptic("medium");
      setSpeech(activeIsland.tapLine, activeIsland.pitch);
    }
  });

  document.getElementById("rival-actor")?.addEventListener("click", () => {
    if (!checkAndConsumeQuota("specialActions")) return;
    playParadiseClash("Diabinho puxou conversa e o Anjinho entrou na discussão!");
  });

  document.getElementById("btn-pick-fruit")?.addEventListener("click", () => {
    if (!checkAndConsumeQuota("specialActions")) return;
    playParadiseClash("Você colheu o Fruto Místico da árvore! O Diabinho sorriu e o Anjinho avisou sobre o preço da escolha.");
  });

  // ===== ITENS DO CENÁRIO PARA PEGAR E DAR =====
  function renderSceneItems(isl) {
    const tray = document.getElementById("scene-items-tray");
    if (!tray) return;
    tray.innerHTML = "";
    (isl.items || []).forEach((itemLabel) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "scene-item-btn";
      btn.textContent = `Dar ${itemLabel}`;
      btn.addEventListener("click", () => {
        if (!checkAndConsumeQuota("specialActions")) return;
        triggerHaptic("light");
        if (isl.id === "paraiso_dupla") {
          playParadiseClash(`Você entregou ${itemLabel} no Paraíso!`);
        } else {
          setSpeech(`Você deu ${itemLabel} para ${isl.name}. Boa escolha, mandou bem!`, isl.pitch);
        }
      });
      tray.appendChild(btn);
    });
  }

  // ===== CONTROLES DA TOPBAR, ÁUDIO E CHAT / MICROFONE =====
  document.getElementById("btn-back-map")?.addEventListener("click", () => {
    stopBgm();
    document.getElementById("island-screen")?.classList.remove("active");
    document.getElementById("map-screen")?.classList.add("active");
    const titleEl = document.getElementById("dynamic-title");
    if (titleEl) titleEl.textContent = "Arquipélago das Lendas — Ilhas RPG";
  });

  document.getElementById("btn-toggle-bgm")?.addEventListener("click", (e) => {
    bgmEnabled = !bgmEnabled;
    e.currentTarget.textContent = bgmEnabled ? "🎵 Som" : "🔇 Mudo";
    if (bgmEnabled) startBgmForIsland(activeIsland.bgmFreq);
    else stopBgm();
  });

  document.getElementById("btn-download-audio")?.addEventListener("click", () => {
    downloadCurrentSpeechAudio(activeIsland.name);
  });

  document.getElementById("chat-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("user-message-input");
    const q = (input?.value || "").trim();
    if (!q) return;
    if (!checkAndConsumeQuota("chats")) return;

    input.value = "";
    triggerHaptic("light");

    if (activeIsland.id === "paraiso_dupla") {
      playParadiseClash(`Sobre "${q}":`);
    } else {
      const reply = `${activeIsland.name}: sobre "${q}" — ${activeIsland.tapLine}`;
      setSpeech(reply, activeIsland.pitch);
    }
  });

  document.getElementById("btn-mic")?.addEventListener("click", () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setSpeech("Seu navegador não liberou microfone por voz aqui. Digite sua pergunta na caixa ao lado!", activeIsland.pitch);
      return;
    }
    const rec = new SpeechRec();
    rec.lang = "pt-BR";
    rec.interimResults = false;
    rec.onresult = (ev) => {
      const transcript = ev.results?.[0]?.[0]?.transcript || "";
      const input = document.getElementById("user-message-input");
      if (input && transcript) {
        input.value = transcript;
        document.getElementById("chat-form")?.requestSubmit();
      }
    };
    rec.start();
  });

  // ===== GUARDA-ROUPA / SKINS =====
  const skinsModal = document.getElementById("skins-modal");
  document.getElementById("btn-open-skins")?.addEventListener("click", () => {
    const list = document.getElementById("skins-list");
    if (!list) return;
    list.innerHTML = "";
    activeIsland.skins.forEach((sk, idx) => {
      const card = document.createElement("button");
      card.type = "button";
      const isLocked = !sk.free && !usageState.unlockedFuturePass;
      card.className = `skin-card ${idx === activeSkinIndex ? "active" : ""} ${isLocked ? "locked" : ""}`;
      card.innerHTML = `<div style="font-size:1.6rem">${sk.emoji}</div><strong>${sk.name}</strong><div style="font-size:0.75rem;color:#9ea7c9">${isLocked ? "🔒 Limite/Bloqueio futuro" : "Disponível"}</div>`;
      card.addEventListener("click", () => {
        if (isLocked) {
          showLimitNotice("skins", "Trocas de Roupa", LIMIT_CONFIG.skins.max);
          return;
        }
        if (!checkAndConsumeQuota("skins")) return;
        activeSkinIndex = idx;
        document.getElementById("hero-emoji").textContent = sk.emoji;
        document.getElementById("hero-outfit").textContent = sk.name;
        if (sk.rivalEmoji) {
          document.getElementById("rival-emoji").textContent = sk.rivalEmoji;
        }
        triggerHaptic("light");
        skinsModal?.classList.add("hidden");
        setSpeech(`Visual trocado para ${sk.name}!`, activeIsland.pitch);
      });
      list.appendChild(card);
    });
    skinsModal?.classList.remove("hidden");
  });

  // ===== JOGOS: PALAVRAS EM PARES (AKINATOR) + 3+ JOGOS DO PERSONAGEM =====
  const gamesModal = document.getElementById("games-modal");
  const WORD_PAIRS = [
    { pair: ["Céu", "Terra"], hint: "Começando do alto ou do chão?" },
    { pair: ["Vida", "Objeto"], hint: "Tem vida ou é algo feito/material?" },
    { pair: ["Comida", "Ferramenta"], hint: "Dá pra comer ou usar como item?" },
    { pair: ["Hambúrguer", "Maçã"], hint: "Agora tá ficando bem perto do que você pensou..." }
  ];
  let duelStep = 0;

  function renderWordDuel() {
    const comment = document.getElementById("duel-comment");
    const btns = document.getElementById("duel-pair-buttons");
    const stepLabel = document.getElementById("duel-step-label");
    if (!comment || !btns || !stepLabel) return;

    if (duelStep >= WORD_PAIRS.length) {
      comment.textContent = `${activeIsland.name}: Acertei! Você pensou em algo com essa vibe (tipo Hambúrguer). Quer tentar outra palavra?`;
      btns.innerHTML = "";
      stepLabel.textContent = "Palpite concluído";
      return;
    }

    const current = WORD_PAIRS[duelStep];
    comment.textContent = `${activeIsland.name}: ${current.hint}`;
    stepLabel.textContent = `Rodada ${duelStep + 1} de ${WORD_PAIRS.length}`;
    btns.innerHTML = "";

    current.pair.forEach((choice) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "pair-choice-btn";
      b.textContent = choice;
      b.addEventListener("click", () => {
        if (!checkAndConsumeQuota("games")) return;
        triggerHaptic("light");
        duelStep += 1;
        renderWordDuel();
      });
      btns.appendChild(b);
    });
  }

  function renderCharacterGames() {
    const selector = document.getElementById("char-game-selector");
    const arena = document.getElementById("minigame-arena");
    if (!selector || !arena) return;

    selector.innerHTML = "";
    const list = activeIsland.games || [];

    const openMini = (g, idx) => {
      selector.querySelectorAll("button").forEach((el, i) => {
        el.classList.toggle("btn-primary", i === idx);
      });
      arena.innerHTML = `
        <h3 style="margin:0 0 6px">${g.title}</h3>
        <p style="margin:0 0 12px;color:#9ea7c9;font-size:0.88rem">${g.desc}</p>
        <button id="btn-play-minigame-round" class="btn btn-primary" type="button">Jogar Rodada</button>
        <div id="minigame-result" style="margin-top:10px;font-weight:700;color:#5eead4"></div>
      `;
      document.getElementById("btn-play-minigame-round")?.addEventListener("click", () => {
        if (!checkAndConsumeQuota("games")) return;
        triggerHaptic("medium");
        const pts = Math.floor(Math.random() * 80) + 20;
        const res = document.getElementById("minigame-result");
        if (res) res.textContent = `Rodada concluída em ${activeIsland.islandTitle}! Pontuação: +${pts} pts`;
      });
    };

    list.forEach((g, idx) => {
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "btn btn-small";
      pill.textContent = `${idx + 1}. ${g.title}`;
      pill.addEventListener("click", () => openMini(g, idx));
      selector.appendChild(pill);
    });

    if (list[0]) openMini(list[0], 0);
  }

  document.getElementById("btn-open-games")?.addEventListener("click", () => {
    duelStep = 0;
    renderWordDuel();
    renderCharacterGames();
    gamesModal?.classList.remove("hidden");
  });

  document.getElementById("btn-reset-duel")?.addEventListener("click", () => {
    duelStep = 0;
    renderWordDuel();
  });

  document.getElementById("tab-word-duel")?.addEventListener("click", (e) => {
    e.currentTarget.classList.add("active");
    document.getElementById("tab-char-games")?.classList.remove("active");
    document.getElementById("word-duel-panel")?.classList.remove("hidden");
    document.getElementById("char-games-panel")?.classList.add("hidden");
  });

  document.getElementById("tab-char-games")?.addEventListener("click", (e) => {
    e.currentTarget.classList.add("active");
    document.getElementById("tab-word-duel")?.classList.remove("active");
    document.getElementById("char-games-panel")?.classList.remove("hidden");
    document.getElementById("word-duel-panel")?.classList.add("hidden");
  });

  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-close");
      if (targetId) document.getElementById(targetId)?.classList.add("hidden");
    });
  });

  // ===== INICIALIZAÇÃO =====
  renderCircularMap();
  selectIsland(0, false);
})();
