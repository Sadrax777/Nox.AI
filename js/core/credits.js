// js/core/credits.js
// Fundação modular para o futuro sistema de créditos do Nox.AI

export function createCreditsSystem({ initialCredits = 0, onLog = null, onChange = null } = {}) {
  let balance = Number.isFinite(initialCredits) ? initialCredits : 0;
  let history = [];

  function notify() {
    if (typeof onChange === 'function') {
      onChange({
        balance,
        history: [...history]
      });
    }
  }

  function record(kind, amount, reason = '', meta = {}) {
    const entry = {
      id: `cr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      timestamp: new Date().toISOString(),
      kind, // 'future-reward' | 'future-spend' | 'set' | 'checkpoint'
      amount,
      balanceAfter: balance,
      reason,
      meta
    };

    history.push(entry);

    if (typeof onLog === 'function') {
      onLog('credits_event', entry);
    }

    notify();
    return entry;
  }

  return {
    getBalance() {
      return balance;
    },

    getHistory() {
      return [...history];
    },

    // Gancho futuro para recompensas (minijogos, conquistas, eventos)
    grantFutureReward(amount, reason = 'Recompensa futura', meta = {}) {
      const value = Math.max(0, Number(amount) || 0);
      balance += value;
      return record('future-reward', value, reason, meta);
    },

    // Gancho futuro para consumo (desbloqueios, itens, apostas)
    spendFutureCredits(amount, reason = 'Uso futuro', meta = {}) {
      const value = Math.max(0, Number(amount) || 0);
      if (value > balance) {
        return {
          ok: false,
          balance,
          reason: 'Saldo insuficiente'
        };
      }
      balance -= value;
      const entry = record('future-spend', -value, reason, meta);
      return {
        ok: true,
        balance,
        entry
      };
    },

    // Marca um ponto de transição sem alterar o saldo atual
    markFutureMilestone(label, meta = {}) {
      return record('checkpoint', 0, label, meta);
    },

    // Restaura ou define estado vindo de save / logs.ai
    hydrate({ balance: savedBalance, history: savedHistory } = {}) {
      if (typeof savedBalance === 'number' && Number.isFinite(savedBalance)) {
        balance = savedBalance;
      }
      if (Array.isArray(savedHistory)) {
        history = [...savedHistory];
      }
      notify();
    }
  };
}
