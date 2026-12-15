export const themeStorageKey = "joukh-theme";

export const restoreThemeScript = `
  try {
    if (localStorage.getItem(${JSON.stringify(themeStorageKey)}) === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;
