const STORAGE_KEY = "random-quotes";

export function loadQuotes(defaultQuotes) {
  if (typeof window === "undefined") {
    return defaultQuotes;
  }

  const storedQuotes = localStorage.getItem(STORAGE_KEY);

  if (!storedQuotes) {
    return defaultQuotes;
  }

  try {
    return JSON.parse(storedQuotes);
  } catch {
    return defaultQuotes;
  }
}

export function saveQuotes(quotes) {
  if (typeof window === "undefined") return;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(quotes));
}

export function clearQuotes() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEY);
}