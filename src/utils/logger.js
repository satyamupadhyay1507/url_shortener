const STORAGE_KEY = 'app_logs';

export function logEvent(eventName, data = {}) {
  const logEntry = {
    timestamp: new Date().toISOString(),
    event: eventName,
    details: data,
  };

  const logs = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  logs.push(logEntry);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(logs));
}

export function getLogs() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
}

export function clearLogs() {
  localStorage.removeItem(STORAGE_KEY);
}