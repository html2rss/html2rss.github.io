// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: "https://html2rss.github.io",
  base: "/",
  redirects: {
    "/configs": "/feed-directory/",
    "/web-application/guides/refine-selectors": "/web-application/guides/customize-feed/",
    "/components/html2rss-web": "/web-application/",
    "/components/html2rss": "/ruby-gem/",
    "/components/html2rss-configs": "/creating-custom-feeds/",
    "/components": "/",
    "/web-application/getting-started/": "/getting-started/",
    "/web-application/how-to/deployment": "/web-application/deployment/",
    "/web-application/how-to/automatic-updates": "/web-application/deployment/",
    "/web-application/how-to/use-automatic-feed-generation":
      "/web-application/guides/use-the-feed-directory/",
    "/web-application/how-to": "/web-application/",
    "/ruby-gem/how-to/dynamic-parameters": "/ruby-gem/guides/dynamic-parameters/",
    "/ruby-gem/how-to": "/ruby-gem/",
    "/ruby-gem/tutorials": "/ruby-gem/",
    "/web-application/guides/use-included-configs": "/web-application/guides/use-the-feed-directory/",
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
        {
          label: "Getting Started",
          link: "/getting-started/",
        },
        {
          label: "Feed Directory",
          link: "/feed-directory/",
        },
        {
          label: "Self-Hosting & Deployment",
          collapsed: false,
          items: [
            "web-application",
            "web-application/deployment",
            {
              label: "Guides",
              items: [{ autogenerate: { directory: "web-application/guides" } }],
            },
            {
              label: "Reference",
              items: [{ autogenerate: { directory: "web-application/reference" } }],
            },
          ],
        },
        {
          label: "How It Works",
          link: "/web-application/concepts/",
        },
        {
          label: "AI Agent Workflows & MCP",
          collapsed: true,
          items: ["ruby-gem/guides/ai-agent-workflows", "ruby-gem/reference/mcp-server"],
        },
        {
          label: "Advanced Feeds",
          link: "/creating-custom-feeds/",
        },
        {
          label: "Ruby Gem & CLI",
          collapsed: true,
          items: [
            "ruby-gem",
            "ruby-gem/installation",
            {
              label: "Guides",
              items: [{ autogenerate: { directory: "ruby-gem/guides" } }],
            },
            {
              label: "Tutorials",
              items: [{ autogenerate: { directory: "ruby-gem/tutorials" } }],
            },
            {
              label: "Reference",
              items: [{ autogenerate: { directory: "ruby-gem/reference" } }],
            },
          ],
        },
        {
          label: "About",
          link: "/about/",
        },
        {
          label: "Get Involved",
          collapsed: true,
          items: [{ autogenerate: { directory: "get-involved" } }],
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
