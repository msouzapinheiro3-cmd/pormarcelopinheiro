// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL e BASE_PATH vêm do GitHub Actions enquanto o domínio próprio não está ligado.
// Quando www.pormarcelopinheiro.com.br estiver apontado, basta remover essas variáveis do workflow.
export default defineConfig({
  site: process.env.SITE_URL || 'https://www.pormarcelopinheiro.com.br',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
