(() => {
    const storageKey = "inventoryhub-theme";
    const storedTheme = window.localStorage.getItem(storageKey);

    if (storedTheme === "light" || storedTheme === "dark") {
        document.documentElement.dataset.theme = storedTheme;
    }

    const isDarkTheme = () => (document.documentElement.dataset.theme ||
        (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark";

    window.inventoryHubTheme = {
        isDarkTheme,
        toggleTheme() {
            const theme = isDarkTheme() ? "light" : "dark";
            document.documentElement.dataset.theme = theme;
            window.localStorage.setItem(storageKey, theme);
            return theme === "dark";
        }
    };
})();
