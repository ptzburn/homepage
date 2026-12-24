import { defineUserConfig } from "./src/types/config";

export default defineUserConfig({
  site: {
    url: "https://hokkanen.io/",
    title: "Milan Hokkanen",
    description: "Web developer and CTO at TalentSeek.",
    author: "Milan Hokkanen",
    profile: "https://github.com/ptzburn",
    lang: "en",
    timezone: "Europe/Helsinki",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: false,
    showTags: false,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [
    { name: "github", url: "https://github.com/ptzburn" },
    { name: "linkedin", url: "https://www.linkedin.com/in/milan-hokkanen" },
    { name: "mail", url: "mailto:milan@hokkanen.io" },
  ],
  shareLinks: [],
});
