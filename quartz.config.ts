import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

/**
 * Quartz 4 Configuration
 *
 * See https://quartz.jzhao.xyz/configuration for more information.
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle: "Growing Notes",
    pageTitleSuffix: "",
    enableSPA: true,
    enablePopovers: true,
    analytics: null, // 분석 도구 비활성화 (나중에 Plausible/Umami 추가 가능)
    locale: "ko-KR",
    baseUrl: "growing-notes.pages.dev", // TODO: Phase 6에서 Cloudflare Pages URL로 확정
    ignorePatterns: ["private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Noto Sans KR",
        body: "Noto Sans KR",
        code: "JetBrains Mono",
      },
      colors: {
        lightMode: {
          light: "#fbf6e8",
          lightgray: "#e8dcb8",
          gray: "#8a7d5e",
          darkgray: "#3e3528",
          dark: "#1a1612",
          secondary: "#8b4513",
          tertiary: "#c97b2a",
          highlight: "rgba(139, 69, 19, 0.12)",
          textHighlight: "#f4d03f88",
        },
        darkMode: {
          light: "#1f1a12",
          lightgray: "#2e2619",
          gray: "#6b5d40",
          darkgray: "#d4c8a0",
          dark: "#f1e8d0",
          secondary: "#d9a066",
          tertiary: "#f4b342",
          highlight: "rgba(217, 160, 102, 0.15)",
          textHighlight: "#b38a0288",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "github-light",
          dark: "github-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "shortest" }),
      Plugin.Description(),
      Plugin.Latex({ renderEngine: "katex" }),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
      // Comment out CustomOgImages to speed up build time
      Plugin.CustomOgImages(),
    ],
  },
}

export default config
