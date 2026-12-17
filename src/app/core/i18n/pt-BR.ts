/** Textes de l'interface en portugais du Brésil (langue par défaut). Les clés font référence. */
export const ptBR = {
  'app.skipToContent': 'Ir para o conteúdo',
  'app.mainNav': 'Menu principal',
  'nav.dashboard': 'Painel',
  'nav.boxes': 'Boxes',
  'nav.customers': 'Clientes',
  'nav.contracts': 'Contratos',
  'nav.invoices': 'Faturas',
  'header.center': 'Centro',
  'header.noCenter': 'Nenhum centro',
  'header.language': 'Idioma',
  'page.comingSoon': 'Esta tela está em construção.',
  'supabase.notConfigured':
    'Banco de dados não configurado: informe a URL e a chave anon do Supabase.',
} as const;

export type MessageKey = keyof typeof ptBR;
export type Messages = Record<MessageKey, string>;
