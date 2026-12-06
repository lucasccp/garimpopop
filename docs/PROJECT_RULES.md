# Project Rules

1. Usar somente assets oficiais de `public/assets/`. Não redesenhar logos, não gerar novos mascotes, não usar imagens genéricas no lugar do Popinho.
2. Cores apenas via tokens de `src/styles.css` (`primary`, `secondary`, `accent`, `background`, `foreground`, `card`, `forest`, `emerald`, `sage`, `ivory`, `graphite`, `surface`). Nunca classes como `text-white`/`bg-black` nem hex soltos em componentes.
3. Tipografia: `h1` Manrope 800; `h2`–`h4` Manrope 700; texto Inter 400/500; botões Inter 600.
4. Contraste mínimo WCAG AA. Sálvia nunca como cor de texto sobre marfim/branco.
5. Mobile-first; espaços generosos; bordas suaves; sombras `shadow-soft`/`shadow-elevated`; animações discretas com `--ease-premium`, respeitando `prefers-reduced-motion`.
6. Proibido: neon, laranja vibrante, gradientes excessivos, estética de panfleto.
7. Comunicação sem promessas exageradas nem urgência falsa; transparência sobre afiliados; não inventar preços, avaliações, descontos ou números de prova social.
8. Não inventar arquivos que não foram fornecidos; registrar faltantes em `ASSETS_INVENTORY.md`.
9. Cada fase só começa após aprovação explícita. Atualizar `IMPLEMENTATION_STATUS.md` ao fim de cada fase.
10. Usar exclusivamente o Supabase externo conectado; não ativar outro backend, compartilhar dados/credenciais com Affiliate Intelligence Lite, contratar serviços ou publicar sem autorização.
11. Papéis separados de perfis, RLS deny-by-default e perfil ativo obrigatório; nenhuma autoatribuição administrativa. Não criar usuários de teste no ambiente oficial sem autorização.
12. Landing congelada: banco administrativo permanece privado e não substitui a configuração pública nesta fase; CRUDs e dados públicos ficam para Fase 3, coleta para Fase 4.
13. Novo escopo: divulgação e aquisição de participantes, sem duplicar operação de afiliados. Ofertas, produtos, marketplaces, cupons e links comerciais não fazem parte da Fase 3; tabelas legadas não serão apagadas sem autorização destrutiva explícita.
14. A Fase 3 exige pré-checkpoint autenticado e de permissões; interface, mocks ou conta ativa no catálogo não substituem validação real. Nenhum dado fictício no banco oficial. Status de integrações futuras não pode simular conexão.
