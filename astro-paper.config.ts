import { defineAstroPaperConfig } from "./src/types/config";

export default defineAstroPaperConfig({
  site: {
    // TODO: replace once the domain is decided
    url: "https://portfolio.ptzburn.workers.dev/",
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
  ],
  shareLinks: [],
});
