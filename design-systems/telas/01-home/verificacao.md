# Verificação — 01-home

- **Data:** 2026-12-15
- **Versão:** 2ª, refeita a partir das referências de `design-systems/references/`
- **Gate:** não rodado nesta versão. A 1ª versão teve `GATE: PASS`; esta segue referências que contrariam regras da skill e passaria do limite de 5 dispensas. Os verificadores rodaram um a um (abaixo) e o gate é encerrado com `gate.mjs --done` depois da aprovação (plan, Tarefa B0, Passo 7).
- **Sorteios da skill que continuam:** navegação `nav-centre`, momento `pinned-chapters` em Laboratório, ritmo `surface-pairs`, botões `block`. Hero e rodapé vêm das referências.
- **axe (4.14.1, WCAG 2.2 A e AA):** 0 violações em 1440, 820, 390 e 320 px, com e sem movimento reduzido. De 16 a 22 itens de contraste ficam sem decisão automática; na amostra conferida na 1ª versão, a causa era o sublinhado em gradiente dos links. Nos blocos, o texto é branco sobre azul, verde ou vermelho, ou azul sobre rosa.
- **perf:** cerca de 632 KB no total. 1 FAIL aceito, "oversized images" em 390 px: SVGs e duas fotos que telas de alta densidade aproveitam.
- **Menu do celular:** abre, fecha ao tocar num item e leva à seção.

## De onde veio cada ideia

| Referência | O que foi aproveitado | Onde |
|---|---|---|
| `navbar-gallery-waxywab-desktop.png` | Cápsulas encostadas, painel com cantos redondos, botão com a seta num círculo | Menu e botões |
| `navbar-gallery-waxywab-desktop.png` | Galeria de ponta a ponta, texto à direita, título gigante com duas fontes | Hero; blocos encostados em Produções |
| `section1.avif` | Mosaico de blocos com vão curto, formas diferentes, cápsulas de links | Caminhos; faixas de Projetos |
| `footer.avif` | Um módulo só, semicírculo de um lado, logotipo gigante | Rodapé (em tablet e celular, vira um arco) |

As três originais não estão no catálogo do 21st.dev. Foram reescritas em HTML e CSS com os módulos, as cores e as fontes da marca; nenhum código, texto ou imagem de terceiros foi usado.

## Avisos aceitos

| Verificador | Aviso | Local | Motivo |
|---|---|---|---|
| consistency | container-edges, row-lines, split-pair | Rodapé | Referência: o módulo passa das margens e o texto foge da curva |
| consistency | container-edges, one-section | `#caminhos`, `#projetos` | Referência: título e texto dentro do bloco de cor |
| consistency | container-edges | Menu e botões | Falso: a seta é um pseudoelemento e termina na margem |
| consistency | heading-scale | "7 edições" | Referência: bloco tipográfico, é desenho e não título |
| consistency | button-styles, off-grid | Contato no celular | Cápsulas de link, não botões de ação |
| consistency | section-height | Rodapé em 390 px | 1,2 tela; cortar mais reduziria a área de toque |
| consistency | copy-headings | Títulos | EX-9: lista de substantivos em inglês |
| consistency | card-layout | `#equipe` | Receita `people-row` da própria skill; pessoa sem foto recebe módulos (EX-5) |
| copy-lint | copy-cast, copy-stat-strip | Nome "Mara"; anos | Pessoa e datas reais |

## Decisões desta tela

- **Duas fontes no título.** A Thunder marca Moda, Artes, Ensino e Sociedade, com peso igual; a Poppins Bold faz o resto e todos os títulos de seção. A Thunder é de alto contraste e, abaixo de uns 50 px, perde as hastes finas ("Equipe" lia-se "Iquipe"); por isso fica só em corpo grande e com um reforço mínimo no traço. No celular o h1 chega perto desse limite: conferir num aparelho real.
- **Blocos:** raio de 40 px (32 no celular) e vão de 8 px, em `marca.css` (`--r-bloco`, `--vao`).
- **Laranja** só recebe texto grande (spec 2.1).
- **Foto do hero:** recorte de `assets/images/hero-labmaes-imagem.webp`, que é uma captura do Instagram em baixa resolução. Trocar pelo original quando houver.

## Fatos assumidos (data-assumed)

- Equipe: Mara Rúbia Sant'Anna (coordenação), Neide Köhler Schulte (subcoordenação), Pam Ignowski e Beatriz Silveira Monteiro (iniciação científica) → confirmar composição atual, cargos e autorização de nome e imagem. Fontes: página de laboratórios do Ceart e `_data/pessoas.json`.
- Projeto "Docência para público com neurodivergências" (2025) → confirmar título curto, situação e descrição. Fonte: página de bolsas SET/DCR do Ceart, edital Fapesc/Udesc 35/2025.
- Realização (Udesc Ceart) e apoio (Fapesc e Abepem) no rodapé geral → hoje esses apoios constam do 7º Caminhos; confirmar se valem para o laboratório.

Também vieram de páginas da Udesc, sem marcação: o seminário "Fundamentos dos Saberes Sensíveis" (notícia de 23/07/2024) e os dados da REAMD.
