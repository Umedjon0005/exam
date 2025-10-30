const API_BASE = process.env.REACT_APP_API_BASE || 'https://6901dd10b208b24affe4028c.mockapi.io';
const RESULTS_RESOURCE = process.env.REACT_APP_RESULTS_RESOURCE || 'exam/exam';

export async function postResultToMockApi(payload) {
  const url = `${API_BASE}/${RESULTS_RESOURCE}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`MockAPI POST failed: ${res.status} ${text}`);
  }
  return res.json();
}

export async function getResultsFromMockApi() {
  const url = `${API_BASE}/${RESULTS_RESOURCE}`;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`MockAPI GET failed: ${res.status} ${text}`);
  }
  return res.json();
}

export function postResultBeacon(payload) {
  try {
    const url = `${API_BASE}/${RESULTS_RESOURCE}`;
    const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
    if (navigator.sendBeacon) {
      return navigator.sendBeacon(url, blob);
    }
  } catch (_) {
    // ignore
  }
  return false;
}

export function buildMockApiPayload({ studentName, score, endedBy, direction, level }) {
  // Shape requested by user
  return {
    createdAt: new Date().toISOString(),
    name: studentName,
    result: `${score}%`,
    getBan: endedBy && endedBy !== 'completed' ? true : false,
    Direction: direction || '',
    level: level || ''
    // id is auto-assigned by MockAPI
  };
}


