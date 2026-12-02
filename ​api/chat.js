      const chatHistory = [];

      function detectMoodFromText(msg) {
        const low = msg.toLowerCase();
        const painWords = [
          'sofrer', 'sofrendo', 'dor', 'triste', 'cansado', 'cansada',
          'ansiedade', 'medo', 'sozinho', 'sozinha', 'mal', 'desespero',
          'me matar', 'quero morrer', 'sem saída', 'acabar com tudo'
        ];
        if (painWords.some((w) => low.includes(w))) return 'care';

        const goodWords = [
          'feliz', 'consegui', 'vitória', 'ganhei', 'mandou bem',
          'da hora', 'top', 'boa', 'alegria', 'comemorar', 'orgulho'
        ];
        if (goodWords.some((w) => low.includes(w))) return 'idle';
        return 'taunt';
      }

      els.chatForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const text = els.chatInput.value.trim();
        if (!text) return;

        const char = characters[state.activeCharId] || characters.gojo;
        const activeSpot = mapSpots.find((s) => s.id === state.activeSpotId) || mapSpots[0];
        const nextMood = detectMoodFromText(text);
        setMood(nextMood);

        appendMsg('Você', text, 'user');
        els.chatInput.value = '';
        chatHistory.push({ role: 'user', text });

        let reply = '';
        let modeUsed = 'local-fallback';

        try {
          const res = await fetch('/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              message: text,
              charId: char.id,
              charName: char.name,
              charRole: char.role,
              worldLabel: activeSpot.label,
              mood: nextMood,
              history: chatHistory.slice(-6)
            })
          });

          if (res.ok) {
            const data = await res.json();
            if (data && typeof data.reply === 'string' && data.reply.trim()) {
              reply = data.reply.trim();
              modeUsed = data.source || 'api';
            }
          }
        } catch (_) {}

        if (!reply) {
          reply = generateReply(char, text);
        }

        chatHistory.push({ role: 'model', text: reply });
        appendMsg(char.name, reply, 'char');
        recordLog('chat_turn', { userText: text, reply, modeUsed });
      });
