// =====================================================================
//  CONFIGURAÇÕES GERAIS DO SITE — edite aqui seus links e textos fixos.
//  Links marcados com "#" ainda precisam ser preenchidos.
// =====================================================================

export const SITE = {
  nome: 'Marcelo Pinheiro',
  marca: 'por Marcelo Pinheiro',
  titulo: 'Marcelo Pinheiro | Estratégia, Gestão e Liderança para Empresários',
  descricao:
    'Análises, tendências e estratégias de negócios para empresários e líderes que querem clareza, autoridade e resultado. Por Marcelo Pinheiro, mentor de empresários e criador do método A.R.R.O.C.H.A.®',
  autor: 'Marcelo Pinheiro',
  minibio:
    'Mentor de empresários, consultor empresarial, professor universitário e palestrante, com mais de 25 anos de experiência em liderança, estratégia e desenvolvimento de negócios. Criador do método A.R.R.O.C.H.A.® e fundador do Estratégos Clube Premium.',
  dominio: 'www.pormarcelopinheiro.com.br',
  // Fotos ficam em public/imagens/. Para trocar, envie a nova foto e mude o nome aqui.
  foto: 'imagens/marcelo-avatar.jpg',
  retrato: 'imagens/marcelo-retrato.jpg',
};

export const LINKS = {
  // Página da sua newsletter no LinkedIn (abra a newsletter e copie o endereço)
  newsletterLinkedin: 'https://www.linkedin.com/build-relation/newsletter-follow?entityUrn=6900448664746356736',
  linkedin: '#',
  youtube: 'https://www.youtube.com/@pormarcelopinheiro',
  instagram: 'https://www.instagram.com/pormarcelopinheiro',
  // Ex.: 'mailto:contato@pormarcelopinheiro.com.br'
  email: 'mailto:marcelo@pormarcelopinheiro.com.br',
  // Ex.: 'https://wa.me/55XXXXXXXXXXX'
  whatsapp: 'https://wa.me/5511934327070?text=' + encodeURIComponent('Olá, Marcelo! Vim pelo blog e gostaria de saber mais sobre o Check-up A.R.R.O.C.H.A.®'),
  whatsappTexto: '(11) 93432-7070',
  estrategosClube: '#',
};

// Página /inscrever: endereço do formulário da ferramenta de e-mail
// (MailerLite, Brevo etc.). Vazio = o botão leva à newsletter do LinkedIn.
export const INSCRICAO = {
  formAction: 'https://assets.mailerlite.com/jsonp/2867581/forms/206825231112734583/subscribe',
};

// Programa de Associados da Amazon (associados.amazon.com.br).
// Cole aqui a sua "ID de rastreamento" (termina em -20). Enquanto estiver vazio,
// os links levam à Amazon normalmente, mas sem gerar comissão.
export const AMAZON_TAG = 'pormarcelop0e-20';

// Categorias do blog. O "slug" aparece no endereço da página.
export const CATEGORIAS = [
  { slug: 'estrategia', nome: 'Estratégia', descricao: 'Decisões, posicionamento e direção de negócio.' },
  { slug: 'gestao', nome: 'Gestão', descricao: 'Processos, indicadores e gestão inteligente.' },
  { slug: 'lideranca', nome: 'Liderança', descricao: 'Formação de líderes, equipes e comunicação.' },
  { slug: 'tendencias', nome: 'Tendências', descricao: 'O que está mudando no mercado e o que fazer com isso.' },
  { slug: 'radar', nome: 'Radar de Negócios', descricao: 'Notícias da semana comentadas para empresários.' },
] as const;

export type CategoriaSlug = (typeof CATEGORIAS)[number]['slug'];

// Menu principal
export const MENU = [
  { href: 'metodo-arrocha', label: 'Método' },
  { href: 'artigos', label: 'Artigos' },
  { href: 'newsletter', label: 'Newsletter' },
  { href: 'videos', label: 'Vídeos' },
  { href: 'leituras', label: 'Leituras' },
  { href: 'podcasts', label: 'Podcasts' },
  { href: 'a-proxima-jogada', label: 'A Próxima Jogada' },
  { href: 'sobre', label: 'Sobre' },
];

// Seções da página de Leituras, na ordem em que aparecem.
export const CATEGORIAS_LEITURA = [
  { id: 'gestao', nome: 'Gestão, estratégia e liderança' },
  { id: 'vendas', nome: 'Vendas e consultoria' },
  { id: 'desenvolvimento', nome: 'Desenvolvimento pessoal e alta performance' },
] as const;
