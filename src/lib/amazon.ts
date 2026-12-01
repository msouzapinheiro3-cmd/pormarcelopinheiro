import { AMAZON_TAG } from '../config';

/** Link da Amazon com a sua tag de associado. Usa o código do livro (asin) se houver; senão, uma busca por título e autor. */
export function linkAmazon(livro: { titulo: string; autor: string; asin?: string; link?: string }): string {
  const tag = AMAZON_TAG.trim();
  let u: URL;
  if (livro.asin) u = new URL(`https://www.amazon.com.br/dp/${livro.asin.trim()}`);
  else if (livro.link && livro.link.includes('amazon.')) u = new URL(livro.link);
  else {
    u = new URL('https://www.amazon.com.br/s');
    u.searchParams.set('k', `${livro.titulo} ${livro.autor}`);
    u.searchParams.set('i', 'stripbooks');
  }
  if (tag) u.searchParams.set('tag', tag);
  return u.toString();
}

export const AVISO_AFILIADO = 'Como Associado da Amazon, ganho com compras qualificadas. Você não paga nada a mais por isso, e ajuda a manter o blog.';
