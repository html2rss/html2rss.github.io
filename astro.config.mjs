// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://html2rss.github.io",
  base: "/",
  redirects: {
    "/common-use-cases": "/",
    "/components": "/",
    "/components/html2rss": "/reference/cli/",
    "/components/html2rss-configs": "/guides/write-a-feed-config/",
    "/components/html2rss-web": "/how-it-works/",
    "/configs": "/feed-directory/",
    "/creating-custom-feeds": "/guides/write-a-feed-config/",
    "/ruby-gem": "/reference/cli/",
    "/ruby-gem/guides/advanced-content-extraction": "/reference/config/selectors/",
    "/ruby-gem/guides/advanced-features": "/reference/config/",
    "/ruby-gem/guides/ai-agent-workflows": "/guides/agent-workflows/",
    "/ruby-gem/guides/backward-compatibility": "/reference/config/",
    "/ruby-gem/guides/capturing-feed-configs": "/guides/write-a-feed-config/",
    "/ruby-gem/guides/custom-http-requests": "/reference/config/requests/",
    "/ruby-gem/guides/dynamic-parameters": "/reference/config/parameters/",
    "/ruby-gem/guides/handling-dynamic-content": "/guides/sites-that-need-a-browser/",
    "/ruby-gem/guides/managing-feed-configs": "/reference/ruby-api/",
    "/ruby-gem/guides/scraping-json": "/reference/config/json/",
    "/ruby-gem/how-to": "/reference/cli/",
    "/ruby-gem/how-to/dynamic-parameters": "/reference/config/parameters/",
    "/ruby-gem/installation": "/guides/install-the-cli/",
    "/ruby-gem/reference/auto-source": "/reference/config/auto-source/",
    "/ruby-gem/reference/channel": "/reference/config/channel/",
    "/ruby-gem/reference/cli-reference": "/reference/cli/",
    "/ruby-gem/reference/configuration": "/reference/config/",
    "/ruby-gem/reference/headers": "/reference/config/requests/",
    "/ruby-gem/reference/language-support": "/reference/config/language-support/",
    "/ruby-gem/reference/mcp-server": "/reference/mcp/",
    "/ruby-gem/reference/ruby-api": "/reference/ruby-api/",
    "/ruby-gem/reference/selectors": "/reference/config/selectors/",
    "/ruby-gem/reference/strategy": "/reference/config/strategy/",
    "/ruby-gem/reference/stylesheets": "/reference/config/stylesheets/",
    "/ruby-gem/reference/wordpress-api": "/reference/config/wordpress-api/",
    "/ruby-gem/tutorials": "/reference/cli/",
    "/ruby-gem/tutorials/simple-blog-list": "/guides/write-a-feed-config/",
    "/ruby-gem/tutorials/your-first-feed": "/guides/write-a-feed-config/",
    "/troubleshooting/troubleshooting": "/troubleshooting/",
    "/web-application": "/how-it-works/",
    "/web-application/concepts": "/how-it-works/",
    "/web-application/deployment": "/guides/deploy/",
    "/web-application/getting-started/": "/getting-started/",
    "/web-application/guides/customize-feed": "/guides/customize-a-feed/",
    "/web-application/guides/feed-page": "/reference/web/feed-page/",
    "/web-application/guides/migrate-from-gilcreator-image": "/guides/migrate-from-gilcreator/",
    "/web-application/guides/os-integration": "/guides/browser-and-phone/",
    "/web-application/guides/refine-selectors": "/guides/customize-a-feed/",
    "/web-application/guides/setup-for-development": "/get-involved/development-setup/",
    "/web-application/guides/use-automatic-feed-generation": "/getting-started/",
    "/web-application/guides/use-included-configs": "/feed-directory/",
    "/web-application/guides/use-the-feed-directory": "/feed-directory/",
    "/web-application/how-to": "/how-it-works/",
    "/web-application/how-to/automatic-updates": "/guides/deploy/",
    "/web-application/how-to/deployment": "/guides/deploy/",
    "/web-application/how-to/use-automatic-feed-generation": "/getting-started/",
    "/web-application/reference": "/reference/web/env-variables/",
    "/web-application/reference/env-variables": "/reference/web/env-variables/",
    "/web-application/reference/monitoring": "/reference/web/monitoring/",
    "/web-application/reference/versioning-and-releases": "/reference/web/releases/",
  },
  build: {
    inlineStylesheets: "auto",
  },
  image: {
    domains: ["html2rss.github.io"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "html2rss.github.io",
      },
    ],
  },
  vite: {
    build: {
      rollupOptions: {
        external: ["satteri"],
        output: {
          // Vite 8 / Rolldown: object-form manualChunks is gone; use codeSplitting.
          codeSplitting: {
            groups: [{ name: "vendor", test: /@astrojs\/starlight/ }],
          },
        },
      },
    },
  },
  integrations: [
    sitemap({
      filter: (page) => {
        // Simple path-based exclusion for known noindex pages
        return !page.includes("/feed-directory/");
      },
    }),
    starlight({
      title: "html2rss",
      customCss: [
        "@fontsource-variable/manrope",
        "@fontsource/ibm-plex-mono/400.css",
        "@fontsource/ibm-plex-mono/500.css",
        "./src/styles/custom.css",
      ],
      favicon: "/brand/mark.svg",
      description:
        "html2rss brings back RSS. It's an open source project with decentralised instances. These instances generate RSS feeds for websites which do not offer them.",
      logo: {
        light: "./public/brand/wordmark-on-light.svg",
        dark: "./public/brand/wordmark-on-dark.svg",
        replacesTitle: true,
        alt: "html2rss logo",
      },
      head: [
        {
          tag: "meta",
          attrs: {
            name: "mobile-web-app-capable",
            content: "yes",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-capable",
            content: "yes",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "apple-mobile-web-app-status-bar-style",
            content: "black",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "referrer",
            content: "no-referrer",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "theme-color",
            content: "#FF8800",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "keywords",
            content:
              "RSS, feed, web scraping, automation, open source, Ruby, Astro, Starlight, html2rss, RSS generator, website to RSS",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "author",
            content: "html2rss team",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "robots",
            content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
          },
        },
        // Machine entry points for agents (RFC 8631, llmstxt.org).
        { tag: "link", attrs: { rel: "service-doc", href: "https://html2rss.github.io/" } },
        {
          tag: "link",
          attrs: {
            rel: "service-desc",
            type: "application/yaml",
            href: "https://raw.githubusercontent.com/html2rss/html2rss-web/main/public/openapi.yaml",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "alternate",
            type: "text/plain",
            href: "https://html2rss.github.io/llms.txt",
            title: "llms.txt",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "alternate",
            type: "text/plain",
            href: "https://html2rss.github.io/llms-full.txt",
            title: "llms-full.txt",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:type",
            content: "website",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:site_name",
            content: "html2rss",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:locale",
            content: "en_US",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image",
            content: "https://html2rss.github.io/assets/og-image.png",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:width",
            content: "1200",
          },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:height",
            content: "630",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:card",
            content: "summary_large_image",
          },
        },
        {
          tag: "meta",
          attrs: {
            name: "twitter:image",
            content: "https://html2rss.github.io/assets/og-image.png",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "apple-touch-icon",
            sizes: "180x180",
            href: "/assets/apple-touch-icon.png",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "icon",
            type: "image/png",
            sizes: "32x32",
            href: "/assets/favicon-32x32.png",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "icon",
            type: "image/png",
            sizes: "16x16",
            href: "/assets/favicon-16x16.png",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "manifest",
            href: "/assets/site.webmanifest",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "shortcut icon",
            href: "/assets/favicon.ico",
          },
        },
        {
          tag: "script",
          attrs: {
            "data-goatcounter": "https://html2rss.goatcounter.com/count",
            async: true,
            src: "//gc.zgo.at/count.js",
          },
        },
        {
          tag: "script",
          attrs: {
            type: "application/ld+json",
          },
          content: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "html2rss",
            description:
              "html2rss brings back RSS. It's an open source project with decentralised instances. These instances generate RSS feeds for websites which do not offer them.",
            url: "https://html2rss.github.io",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Web",
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
            },
            author: {
              "@type": "Organization",
              name: "html2rss",
              url: "https://github.com/html2rss",
            },
            license: "https://github.com/html2rss/html2rss/blob/main/LICENSE",
            codeRepository: "https://github.com/html2rss/html2rss",
            programmingLanguage: "Ruby",
            keywords: "RSS, feed, web scraping, automation, open source, Ruby, Astro, Starlight",
            featureList: [
              "Create RSS feeds from web pages",
              "No coding required",
              "Open source",
              "Decentralized instances",
              "Web application interface",
              "Ruby gem for developers",
            ],
          }),
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/html2rss",
        },
      ],
      editLink: {
        baseUrl: "https://github.com/html2rss/html2rss.github.io/edit/main/",
      },
      sidebar: [
        { label: "Getting Started", link: "/getting-started/" },
        { label: "Feed Directory", link: "/feed-directory/" },
        {
          label: "Guides",
          items: [
            { label: "Use your feeds", items: ["guides/customize-a-feed", "guides/browser-and-phone"] },
            {
              label: "Run an instance",
              items: [
                "guides/deploy",
                "guides/add-a-custom-feed",
                "guides/sites-that-need-a-browser",
                "guides/migrate-from-gilcreator",
                "guides/publish-feeds-with-github-actions",
              ],
            },
            {
              label: "Agents and configs",
              items: ["guides/agent-workflows", "guides/write-a-feed-config", "guides/install-the-cli"],
            },
          ],
        },
        { label: "How It Works", items: [{ autogenerate: { directory: "how-it-works" } }] },
        {
          label: "Reference",
          items: [
            { label: "Web app", collapsed: true, items: [{ autogenerate: { directory: "reference/web" } }] },
            {
              label: "Feed config",
              collapsed: true,
              items: [{ autogenerate: { directory: "reference/config" } }],
            },
            "reference/cli",
            "reference/mcp",
            "reference/ruby-api",
            "reference/fetch-policy",
          ],
        },
        { label: "Troubleshooting", link: "/troubleshooting/" },
        { label: "Get Involved", collapsed: true, items: [{ autogenerate: { directory: "get-involved" } }] },
        {
          label: "About",
          items: [{ label: "About html2rss", link: "/about/" }, "about/compare-tools"],
        },
      ],
      defaultLocale: "root",
      locales: {
        root: {
          label: "English",
          lang: "en",
        },
      },
    }),
  ],
});
