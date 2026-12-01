// js/core/logs.js
// Gerencia o histórico contínuo, momentos importantes e exportação do logs.ai

export function createLogsSystem({ storageKey = 'nox_ai_logs_v1', onUpdate = null } = {}) {
  let entries = [];

  function notify() {
    if (typeof onUpdate === 'function') {
      onUpdate([...entries]);
    }
  }

  function saveToStorage() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(entries.slice(-300)));
    } catch (_) {
      // Ignora bloqueios de armazenamento do navegador
    }
  }

  function loadFromStorage() {
    try {
      const raw = localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          entries = parsed;
        }
      }
    } catch (_) {
      entries = [];
    }
    notify();
  }

  function record(type, charId, payload = {}, pinned = false) {
    const entry = {
      id: `log_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toISOString(),
      charId,
      type,
      pinned,
      payload
    };
    entries.push(entry);
    saveToStorage();
    notify();
    return entry;
  }

  function exportAsJson(extraData = {}) {
    const bundle = {
      system: 'logs.ai',
      exportedAt: new Date().toISOString(),
      totalEvents: entries.length,
      ...extraData,
      events: entries
    };
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `logs-ai-${Date.now()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  loadFromStorage();

  return {
    record,
    getAll() {
      return [...entries];
    },
    getPinned() {
      return entries.filter((e) => e.pinned);
    },
    exportAsJson
  };
}
