window.veyraUi = {
    initializeTheme: function () {
        const savedTheme = window.localStorage.getItem("veyra-theme");
        const useDarkTheme = savedTheme
            ? savedTheme === "dark"
            : window.matchMedia("(prefers-color-scheme: dark)").matches;

        document.documentElement.dataset.theme = useDarkTheme ? "dark" : "light";
        return useDarkTheme;
    },
    toggleTheme: function () {
        const useDarkTheme = document.documentElement.dataset.theme !== "dark";
        document.documentElement.dataset.theme = useDarkTheme ? "dark" : "light";
        window.localStorage.setItem("veyra-theme", useDarkTheme ? "dark" : "light");
        return useDarkTheme;
    },
    downloadCsv: function (fileName, csvContent) {
        const blob = new Blob(["\uFEFF", csvContent], { type: "text/csv;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = fileName;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(function () {
            URL.revokeObjectURL(url);
        }, 1000);
    }
};
