
const zzSessionFiles = new Map();
let zzSessionDb = Promise.resolve(null);
let zzSessionOpening = null;

function zzSessionOpen() {
  if (zzSessionOpening) return zzSessionOpening;
  if (typeof indexedDB === "undefined") {
    zzSessionDb = Promise.resolve(null);
    zzSessionOpening = zzSessionDb;
    return zzSessionDb;
  }
  zzSessionOpening = new Promise((resolve, reject) => {
    const req = indexedDB.open("poo-stitch-session", 1);
    req.onupgradeneeded = () => {
      if (!req.result.objectStoreNames.contains("files")) {
        req.result.createObjectStore("files");
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
    req.onblocked = () => reject(new Error("IndexedDB blocked"));
  }).catch((e) => {
    console.warn("Poo-Stitch: browser session storage unavailable", e);
    return null;
  });
  return zzSessionOpening;
}

export function zz_session_preload() {
  return zzSessionOpen().then((db) => {
    if (!db) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("files", "readonly");
      const req = tx.objectStore("files").openCursor();
      req.onsuccess = () => {
        const cursor = req.result;
        if (!cursor) return;
        const v = cursor.value;
        const bytes = v instanceof Uint8Array ? new Uint8Array(v)
          : v instanceof ArrayBuffer ? new Uint8Array(v) : null;
        if (bytes) zzSessionFiles.set(String(cursor.key), bytes);
        cursor.continue();
      };
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
    });
  }).catch((e) => {
    console.warn("Poo-Stitch: couldn't read the saved session", e);
  });
}

export function zz_session_has(name) {
  return zzSessionFiles.has(name);
}

export function zz_session_get(name) {
  const bytes = zzSessionFiles.get(name);
  return bytes || new Uint8Array(0);
}

export function zz_session_put(name, bytes) {
  const copy = new Uint8Array(bytes);
  zzSessionFiles.set(name, copy);
  zzSessionOpen().then((db) => {
    if (!db) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("files", "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
      tx.objectStore("files").put(copy, name);
    });
  }).catch((e) => console.error("Poo-Stitch: couldn't save the session", e));
}

export function zz_session_delete(name) {
  zzSessionFiles.delete(name);
  zzSessionOpen().then((db) => {
    if (!db) return;
    return new Promise((resolve, reject) => {
      const tx = db.transaction("files", "readwrite");
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error);
      tx.objectStore("files").delete(name);
    });
  }).catch((e) => console.error("Poo-Stitch: couldn't update the session", e));
}

export function zz_session_keys() {
  return Array.from(zzSessionFiles.keys());
}
