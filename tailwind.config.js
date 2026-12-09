/** Design tokens live in src/index.css as CSS variables (light + .dark). */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: "var(--bg)",
        sbg: "var(--sbg)",
        sf: "var(--sf)",
        b2: "var(--b2)",
        b3: "var(--b3)",
        tx: "var(--tx)",
        mu: "var(--mu)",
        mt: "var(--mt)",
        bd: "var(--bd)",
        bd2: "var(--bd2)",
        ac: "var(--ac)",
        ach: "var(--ach)",
        acx: "var(--acx)",
        acs: "var(--acs)",
        btt: "var(--btt)",
        foc: "var(--foc)",
        ok: "var(--okt)",
        oks: "var(--oks)",
        wr: "var(--wrt)",
        wrs: "var(--wrs)",
        er: "var(--ert)",
        ers: "var(--ers)",
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      /* Strong custom curves — the built-in easings are too weak to read as intentional. */
      transitionTimingFunction: {
        out: "cubic-bezier(0.23, 1, 0.32, 1)",
        soft: "cubic-bezier(0.16, 1, 0.3, 1)",
        inout: "cubic-bezier(0.77, 0, 0.175, 1)",
        drawer: "cubic-bezier(0.32, 0.72, 0, 1)",
      },
    },
  },
  plugins: [],
};
