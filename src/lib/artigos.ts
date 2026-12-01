import { getCollection } from 'astro:content';

/** Artigos publicados: sem "rascunho: true" e com data de hoje ou anterior (permite agendar posts). */
export async function artigosPublicados() {
  const agora = Date.now();
  const todos = await getCollection('artigos', ({ data }) => !data.rascunho && data.data.valueOf() <= agora);
  return todos.sort((a, b) => b.data.data.valueOf() - a.data.data.valueOf());
}
