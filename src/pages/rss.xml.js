import rss from '@astrojs/rss';
import { artigosPublicados } from '../lib/artigos';
import { SITE } from '../config';

export async function GET(context) {
  const artigos = await artigosPublicados();
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE.marca,
    description: SITE.descricao,
    site: context.site,
    customData: '<language>pt-br</language>',
    items: artigos.map((a) => ({
      title: a.data.titulo,
      description: a.data.resumo,
      pubDate: a.data.data,
      link: `${base}/artigos/${a.id}/`,
    })),
  });
}
