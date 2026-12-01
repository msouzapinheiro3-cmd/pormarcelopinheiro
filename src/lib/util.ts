import { CATEGORIAS } from '../config';

/** Monta um link interno respeitando o "base" do site. */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const clean = path.replace(/^\//, '');
  return `${base}/${clean}`;
}

export function dataBR(d: Date): string {
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function nomeCategoria(slug: string): string {
  return CATEGORIAS.find((c) => c.slug === slug)?.nome ?? slug;
}

export function tempoLeitura(texto = ''): string {
  const palavras = texto.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(palavras / 200))} min de leitura`;
}

export function linkAtivo(href: string): boolean {
  return href !== '#' && href.trim() !== '';
}
