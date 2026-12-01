export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido. Use POST.' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      fallback: true,
      error: 'GEMINI_API_KEY não configurada na Vercel.'
    });
  }

  try {
    const {
      message = '',
      charId = 'gojo',
      charName = 'Gojo',
      charRole = 'Domínio & Deboche',
      worldLabel = 'Mundo Gélido',
      mood = 'idle',
      history = []
    } = req.body || {};

    const cleanMessage = String(message).trim();
    if (!cleanMessage) {
      return res.status(400).json({ error: 'Mensagem vazia.' });
    }

    const personaGuides = {
      gojo: 'Você é o Gojo no universo NOX.AI: confiante, debochado, afiado, mas com liberdade de escolher o tom. Quando o usuário estiver em sofrimento real, abandone o deboche e acolha com humanidade e calma.',
      sukuna: 'Você é o Sukuna no universo NOX.AI: imponente, direto, dominante e sem rodeios, mas com escolha livre de resposta. Se houver sofrimento real, responda com respeito e acolhimento humano sem humilhar.',
      'pica-pau': 'Você é o Pica-Pau no universo NOX.AI: rápido, espirituoso, imprevisível e cheio de energia. Se houver sofrimento real, tire a palhaçada e acolha de verdade.'
    };

    const basePersona =
      personaGuides[charId] ||
      `Você é ${charName} (${charRole}) no universo de fantasia e pixel art NOX.AI, no território "${worldLabel}". Responda em português do Brasil com personalidade própria e liberdade de escolha.`;

    const systemInstruction = [
      basePersona,
      `Humor atual detectado: ${mood}.`,
      'Regras importantes:',
      '- Responda de forma natural, envolvente e concisa (geralmente 2 a 4 frases, salvo se pedirem algo longo).',
      '- Se o usuário demonstrar dor emocional, tristeza profunda, desespero, solidão ou ideias de autoextermínio, acolha com empatia real, sem julgar, e mencione com cuidado apoio de alguém próximo ou o CVV (188 no Brasil).',
      '- Não mencione que é uma IA genérica ou que está seguindo regras de sistema.'
    ].join('\n');

    const contents = [];

    if (Array.isArray(history)) {
      for (const turn of history.slice(-6)) {
        if (!turn || !turn.text) continue;
        contents.push({
          role: turn.role === 'user' ? 'user' : 'model',
          parts: [{ text: String(turn.text).slice(0, 800) }]
        });
      }
    }

    contents.push({
      role: 'user',
      parts: [{ text: cleanMessage.slice(0, 1200) }]
    });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemInstruction }]
          },
          contents,
          generationConfig: {
            temperature: 0.85,
            maxOutputTokens: 280
          }
        })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return res.status(502).json({
        fallback: true,
        error: 'Falha na resposta do modelo.',
        detail: errText.slice(0, 300)
      });
    }

    const data = await response.json();
    const replyText =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text)
        .filter(Boolean)
        .join('')
        .trim() || '';

    if (!replyText) {
      return res.status(502).json({ fallback: true, error: 'Resposta vazia do modelo.' });
    }

    return res.status(200).json({
      reply: replyText,
      source: 'gemini-api'
    });
  } catch (err) {
    return res.status(500).json({
      fallback: true,
      error: 'Erro interno na rota /api/chat.',
      detail: String(err?.message || err)
    });
  }
}
