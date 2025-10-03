import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  modules: ["shadcn-nuxt", "@vueuse/nuxt"],
  devtools: {
    enabled: true,
  },
  css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },
  shadcn: {
    /**
     * Prefix for all the imported component
     */
    prefix: "",
    /**
     * Directory that the component lives in.
     * @default "./components/ui"
     */
    componentDir: "./components/ui",
  },
  nitro: {
    preset: "static",
  },
  app: {
    head: {
      title: "Portfolio Jens Zeef",
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1, maximum-scale=1",
      meta: [
        {
          name: "description",
          content:
            "Welkom op mijn portfolio! Ik ben Jens Zeef, software developer uit Groningen. Bekijk mijn projecten, werkervaring en neem gerust contact op.",
        },
        {
          name: "keywords",
          content:
            "Jens Zeef, portfolio, Groningen, software development, projecten, werkervaring, backend developer, game development, Vue, C#, PHP, Laravel",
        },
        { name: "author", content: "Jens Zeef" },

        // Open Graph
        { property: "og:title", content: "Portfolio Jens Zeef" },
        {
          property: "og:description",
          content:
            "Software developer uit Groningen. Bekijk mijn projecten en ervaring.",
        },
        { property: "og:image", content: "/favicon.png" },
        { property: "og:url", content: "https://jenszeef.nl" },
        { property: "og:locale", content: "nl_NL" },
        { property: "og:site_name", content: "Portfolio Jens Zeef" },

        // Twitter
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Portfolio Jens Zeef" },
        {
          name: "twitter:description",
          content:
            "Portfolio & projecten van Jens Zeef, software developer uit Groningen.",
        },
      ],
    },
  },
  // ssr: false,
  // i18n: {
  //   defaultLocale: "nl",
  //   locales: [
  //     { code: "en", name: "English", file: "en.json" },
  //     { code: "nl", name: "Nederlands", file: "nl.json" },
  //   ],
  // },
});
