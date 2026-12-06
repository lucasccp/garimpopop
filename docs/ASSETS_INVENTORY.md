# Assets Inventory

Todos os arquivos são cópias exatas dos originais enviados (sem redesenho, recorte ou recompressão), exceto o favicon PNG, rasterizado a partir do SVG oficial.

| Arquivo recebido                | Caminho no projeto                                    | Formato / tamanho            | Observação                                                                                           |
| ------------------------------- | ----------------------------------------------------- | ---------------------------- | ---------------------------------------------------------------------------------------------------- |
| 01_principal_transparente.svg   | `public/assets/brand/logo-primary.svg`                | SVG 620×260                  | Fundo transparente; símbolo sálvia + wordmark                                                        |
| 04_horizontal.svg               | `public/assets/brand/logo-horizontal.svg`             | SVG 950×180                  | **Inclui fundo Forest Green (#142D24) embutido**                                                     |
| 05_mono_branco.png              | `public/assets/brand/logo-white.png`                  | PNG 1240×520, transparente   | Recebido em PNG, não SVG — mantido `.png`                                                            |
| 11_favicon.svg                  | `public/assets/brand/favicon.svg`                     | SVG 200×200                  | Fundo floresta embutido                                                                              |
| 11_favicon.svg (derivado)       | `public/assets/brand/favicon.png`                     | PNG 512×512                  | Rasterizado do SVG oficial                                                                           |
| 11_favicon.svg (derivado)       | `public/favicon.png` + `public/favicon.svg`           | PNG 64×64 / SVG              | Ícone da aba do navegador                                                                            |
| popinho_principal.png           | `public/assets/mascot/popinho-principal.png`          | PNG 1199×1312, transparente  | Pose principal                                                                                       |
| poses.png                       | `public/assets/mascot/poses/poses-sheet.png`          | PNG 1536×1024                | Folha com 6 poses (acenar, investigar, celular, celebrar, correr com sacola, joinha) — não recortada |
| vistas_expressoes.png           | `public/assets/mascot/popinho-views-expressions.png`  | PNG 1774×887                 | Referência de vistas e expressões                                                                    |
| pose_ola.png (Fase 1)           | `public/assets/mascot/poses/popinho-ola.png`          | PNG 512×512, transparente    | Usada em "Conheça o Popinho"; fragmento de outra pose na borda direita (oculto por CSS)              |
| pose_investigando.png (Fase 1)  | `public/assets/mascot/poses/popinho-investigando.png` | PNG 512×512, transparente    | Usada em "Como funciona" (desktop)                                                                   |
| pose_compras.png (Fase 1)       | `public/assets/mascot/poses/popinho-compras.png`      | PNG 512×512, transparente    | Versão anterior preservada; não usada na página                                                      |
| pose_compras-2.png (Fase 1.1)   | `public/assets/mascot/poses/popinho-compras-2.png`    | PNG 512×512, transparente    | Nova versão oficial usada no CTA final, sem recorte de exibição                                       |
| pose_celular.png (Fase 1.1)     | `public/assets/mascot/poses/popinho-celular.png`      | PNG 512×512, transparente    | Catalogada como reserva oficial; não usada na página                                                  |
| 04_horizontal.png (Fase 1)      | `public/assets/brand/logo-horizontal.png`             | PNG 1900×360, fundo floresta | Reserva; o site usa o SVG                                                                            |
| 08_monograma.png (Fase 1)       | `public/assets/brand/monogram.png`                    | PNG 600×600, fundo sálvia    | Ainda não utilizado                                                                                  |
| Garimpo_Pop_Manual_da_Marca.pdf | não incluído no app                                   | PDF 12 páginas               | Fonte das regras em `BRAND_GUIDELINES.md`                                                            |

Pastas vazias reservadas: `public/assets/icons/`, `public/assets/banners/`.

## Faltantes

- Logo branco em **SVG** (`logo-white.svg`): só foi recebido PNG.
- Versões dos logos horizontal e favicon **sem fundo** (transparentes).
- Poses individuais em resolução maior (as recebidas têm 512 px) e as poses "celebrar" e "joinha" separadas. A pose com celular foi recebida em 06/12/2026.
- Ícones (`icons/`) e banners do Media Kit (`banners/`).
- Imagem de compartilhamento social (og:image 1200×630).
- Versões WebP otimizadas para web.
- Logo para fundo escuro (versão colorida) citado no manual.

## Uso na landing page (Fase 1)

- Header: `logo-horizontal.svg` · Footer: `logo-white.png` · Hero: `popinho-principal.png` (prioridade alta) · Demais poses com lazy loading.
- `poses-sheet.png` e `popinho-views-expressions.png` não são usadas como imagens promocionais.

## Inspeção — Fase 1.1

- `popinho-ola.png`: fragmentos na direita e abaixo dos pés ocultados por `clip-path` apenas na exibição.
- `popinho-investigando.png`: fragmento abaixo dos pés também ocultado na exibição.
- `popinho-compras.png`: versão anterior com boné e rastro à esquerda truncados, preservada apenas como arquivo histórico.
- `popinho-compras-2.png`: nova versão recebida em 06/12/2026 e aplicada no CTA final, com margens de exibição preservadas. O PNG ainda encosta nas bordas superior/laterais; nenhum pixel ausente foi reconstruído nem se atribui esse limite ao layout.
- `popinho-celular.png`: nova pose oficial com celular, recebida em 06/12/2026; catalogada sem substituir a pose principal ou de boas-vindas.
- As duas novas cópias foram verificadas por SHA-256 e são idênticas aos anexos.
- Nenhum original foi editado, recomprimido ou redesenhado.
- Lojas confirmadas pelo usuário: Mercado Livre, Amazon e Shopee. Nenhum logo baixado ou adicionado; a decisão registrada do usuário é manter os logos ocultos.
- Fontes oficiais pesquisadas: Mercado Livre (`https://www.mercadolivre.com.br/` e brandbook jurídico em domínio `http2.mlstatic.com`), Amazon (`https://press.aboutamazon.com/images-and-videos` e diretrizes de marcas do programa de associados), Shopee (página corporativa `https://www.sea.com/products/shopee` e diretrizes criativas em `seller.shopee.ph`). Disponibilidade pública de um arquivo não comprova licença de uso; regras regionais e contratuais devem ser respeitadas.
