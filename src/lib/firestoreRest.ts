import firebaseConfig from '../../firebase-applet-config.json';

const BASE_URL = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;
const API_KEY = firebaseConfig.apiKey;

type FirestoreRestValue =
  | { stringValue: string }
  | { booleanValue: boolean }
  | { integerValue: string }
  | { doubleValue: number }
  | { timestampValue: string }
  | { nullValue: null }
  | { arrayValue: { values?: FirestoreRestValue[] } }
  | { mapValue: { fields?: Record<string, FirestoreRestValue> } };

interface FirestoreRestDoc {
  name: string;
  fields?: Record<string, FirestoreRestValue>;
  createTime?: string;
  updateTime?: string;
}

function decodeValue(value: FirestoreRestValue): unknown {
  if ('stringValue' in value) return value.stringValue;
  if ('booleanValue' in value) return value.booleanValue;
  if ('integerValue' in value) return Number(value.integerValue);
  if ('doubleValue' in value) return value.doubleValue;
  if ('timestampValue' in value) return value.timestampValue;
  if ('nullValue' in value) return null;
  if ('arrayValue' in value) {
    return (value.arrayValue.values || []).map(decodeValue);
  }
  if ('mapValue' in value) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value.mapValue.fields || {})) {
      out[k] = decodeValue(v);
    }
    return out;
  }
  return undefined;
}

function decodeDoc<T>(doc: FirestoreRestDoc): T & { id: string } {
  const parts = doc.name.split('/');
  const id = parts[parts.length - 1] || '';
  const data: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(doc.fields || {})) {
    data[k] = decodeValue(v);
  }
  return { id, ...(data as T) };
}

function encodeValue(value: unknown): FirestoreRestValue {
  if (value === null || value === undefined) return { nullValue: null };
  if (typeof value === 'boolean') return { booleanValue: value };
  if (typeof value === 'number') {
    return Number.isInteger(value)
      ? { integerValue: String(value) }
      : { doubleValue: value };
  }
  if (typeof value === 'string') return { stringValue: value };
  if (value instanceof Date) return { timestampValue: value.toISOString() };
  if (Array.isArray(value)) {
    return { arrayValue: { values: value.map(encodeValue) } };
  }
  if (typeof value === 'object') {
    const fields: Record<string, FirestoreRestValue> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (v !== undefined) fields[k] = encodeValue(v);
    }
    return { mapValue: { fields } };
  }
  return { stringValue: String(value) };
}

async function fetchWithTimeout(
  url: string,
  options: RequestInit = {},
  timeoutMs = 7000
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

export async function restPing(): Promise<boolean> {
  try {
    const res = await fetchWithTimeout(
      `${BASE_URL}/siteSettings/general?key=${encodeURIComponent(API_KEY)}`,
      { method: 'GET' },
      6000
    );
    // 200 (found), 404 (empty db), or 403 (rules active) all confirm the backend is reachable.
    return res.status < 500;
  } catch {
    return false;
  }
}

export async function restGetDocument<T>(
  collectionId: string,
  docId: string
): Promise<(T & { id: string }) | null> {
  const res = await fetchWithTimeout(
    `${BASE_URL}/${encodeURIComponent(collectionId)}/${encodeURIComponent(
      docId
    )}?key=${encodeURIComponent(API_KEY)}`
  );
  if (res.status === 404) return null;
  if (!res.ok) {
    throw new Error(`Firestore REST GET ${collectionId}/${docId}: HTTP ${res.status}`);
  }
  const json = (await res.json()) as FirestoreRestDoc;
  return decodeDoc<T>(json);
}

export async function restListByBoolean<T>(
  collectionId: string,
  fieldPath: string,
  fieldValue: boolean,
  maxDocs = 40
): Promise<(T & { id: string })[]> {
  const res = await fetchWithTimeout(
    `${BASE_URL}:runQuery?key=${encodeURIComponent(API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        structuredQuery: {
          from: [{ collectionId }],
          where: {
            fieldFilter: {
              field: { fieldPath },
              op: 'EQUAL',
              value: { booleanValue: fieldValue },
            },
          },
          limit: maxDocs,
        },
      }),
    }
  );
  if (!res.ok) {
    throw new Error(`Firestore REST query ${collectionId}: HTTP ${res.status}`);
  }
  const rows = (await res.json()) as Array<{ document?: FirestoreRestDoc }>;
  return rows
    .filter((row): row is { document: FirestoreRestDoc } => Boolean(row.document))
    .map((row) => decodeDoc<T>(row.document));
}

export async function restCreateWithServerTime(
  collectionId: string,
  docId: string,
  data: Record<string, unknown>,
  serverTimeFields: string[] = ['createdAt', 'updatedAt']
): Promise<void> {
  const docName = `projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents/${collectionId}/${docId}`;
  const fields: Record<string, FirestoreRestValue> = {};
  for (const [k, v] of Object.entries(data)) {
    if (v !== undefined && !serverTimeFields.includes(k)) {
      fields[k] = encodeValue(v);
    }
  }

  const res = await fetchWithTimeout(
    `${BASE_URL}:commit?key=${encodeURIComponent(API_KEY)}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        writes: [
          {
            update: {
              name: docName,
              fields,
            },
            updateTransforms: serverTimeFields.map((fieldPath) => ({
              fieldPath,
              setToServerValue: 'REQUEST_TIME',
            })),
            currentDocument: { exists: false },
          },
        ],
      }),
    },
    10000
  );

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(
      `Firestore REST commit ${collectionId}/${docId} failed (${res.status}): ${body}`
    );
  }
}
