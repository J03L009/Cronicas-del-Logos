/**
 * Crónicas del Logos — Parser CSV compatible con RFC 4180 (UTF-8)
 * Maneja correctamente:
 *  - Campos entre comillas dobles ("...")
 *  - Comas y saltos de línea dentro de campos entrecomillados
 *  - Comillas escapadas ("")
 *  - Etiquetas HTML permitidas (<span class='term'>, <span class='quote'>) y acentos/ñ UTF-8
 *  - BOM UTF-8 opcional (\uFEFF)
 */

export function parseCsvRows(inputText) {
  if (!inputText) return [];
  const text = inputText.charCodeAt(0) === 0xfeff ? inputText.slice(1) : inputText;

  const rows = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i += 1) {
    const ch = text[i];

    if (inQuotes) {
      if (ch === '"') {
        if (i + 1 < text.length && text[i + 1] === '"') {
          currentField += '"';
          i += 1;
        } else {
          inQuotes = false;
        }
      } else {
        currentField += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      currentRow.push(currentField);
      currentField = '';
    } else if (ch === '\r') {
      if (i + 1 < text.length && text[i + 1] === '\n') {
        i += 1;
      }
      currentRow.push(currentField);
      currentField = '';
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
    } else if (ch === '\n') {
      currentRow.push(currentField);
      currentField = '';
      if (currentRow.some((cell) => cell.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
    } else {
      currentField += ch;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    if (currentRow.some((cell) => cell.length > 0)) {
      rows.push(currentRow);
    }
  }

  return rows;
}

export function parseCsvObjects(inputText) {
  const rows = parseCsvRows(inputText);
  if (rows.length === 0) return [];

  const headers = rows[0].map((h) => h.trim());
  const objects = [];

  for (let r = 1; r < rows.length; r += 1) {
    const row = rows[r];
    if (row.every((c) => !c || !c.trim())) continue;
    const obj = {};
    for (let c = 0; c < headers.length; c += 1) {
      const key = headers[c];
      if (!key) continue;
      obj[key] = c < row.length ? row[c] : '';
    }
    objects.push(obj);
  }

  return objects;
}

export async function fetchCsvObjects(url) {
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} al cargar CSV: ${url}`);
  }
  const text = await res.text();
  return parseCsvObjects(text);
}

export function splitPipeList(str) {
  if (!str) return [];
  return String(str)
    .split('|')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function parseSkipMap(str) {
  const map = {};
  if (!str) return map;
  splitPipeList(str).forEach((pair) => {
    const [fromId, toId] = pair.split('>').map((s) => s.trim());
    if (fromId && toId) map[fromId] = toId;
  });
  return map;
}
