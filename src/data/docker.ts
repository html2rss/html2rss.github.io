export const dockerHubRepository = 'html2rss/web';
export const dockerHubUrl = `https://hub.docker.com/r/${dockerHubRepository}`;
export const webImage = `${dockerHubRepository}:1`;
export const botasaurusImage = 'html2rss/botasaurus-scrape-api:latest';

export const composeSnippets = {
  secure: `services:
  html2rss-web:
    image: ${webImage}
    restart: unless-stopped
    env_file: .env
    environment:
      RACK_ENV: production
      PORT: 4000
      HTML2RSS_SECRET_KEY: \${HTML2RSS_SECRET_KEY:?set HTML2RSS_SECRET_KEY}
      HTML2RSS_ACCESS_TOKEN: \${HTML2RSS_ACCESS_TOKEN:?set HTML2RSS_ACCESS_TOKEN}
      AUTO_SOURCE_ENABLED: "true"
      SENTRY_DSN: \${SENTRY_DSN:-}
      BOTASAURUS_SCRAPER_URL: http://botasaurus:4010

  botasaurus:
    image: ${botasaurusImage}
    restart: unless-stopped`,
  resourceGuardrails: `services:
  html2rss-web:
    image: ${webImage}
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: "0.5"
        reservations:
          memory: 256M
          cpus: "0.25"`,
} satisfies Record<string, string>;

export type ComposeVariant = keyof typeof composeSnippets;
