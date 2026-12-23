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

// Rodízio semanal: número da semana (muda toda segunda-feira, horário de Brasília).
export function semanaAtual(data = new Date()): number {
  const brt = new Date(data.getTime() - 3 * 3600 * 1000);
  const dias = Math.floor(brt.getTime() / 86400000) + 3; // 01/01/1970 foi quinta-feira
  return Math.floor(dias / 7);
}

// Embaralha de forma previsível: a mesma semana gera sempre a mesma ordem.
export function embaralharDaSemana<T>(itens: T[], extra = 0): T[] {
  let s = (semanaAtual() * 2654435761 + extra * 97) >>> 0;
  const rand = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const a = [...itens];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
