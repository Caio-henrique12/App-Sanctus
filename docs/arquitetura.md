# Arquitetura do Sanctus

O Sanctus é um **app web full-stack** (espaço do Muse, slug `aplicativo-catolico`): a interface roda no navegador e um servidor próprio guarda os dados do usuário (progresso de oração, intenções, diário, marcações na Bíblia). Por isso ele **não é um site estático exportável** em um único arquivo HTML — o código e o banco vivem no ambiente do Muse, e este repositório guarda a documentação, os dados públicos dos santos e os assets.

## Telas / módulos

- **Dashboard** — meta diária de oração (anel de progresso), streak, últimos 7 dias, totais por oração e banner com um santo e sua frase em balão de fala.
- **Santos** — cards dos 11 santos; ao abrir, história completa, citação, festa, padroado e 5 dicas para uma vida santa.
- **Escolha seu Santo** — o santo escolhido aparece com mais frequência no banner.
- **Bíblia Ave-Maria** — índice dos 73 livros, leitura por capítulo e marca-texto colorido por versículo.
- **Plano de leitura** — questionário de livros já lidos + plano dia a dia por livro.
- **Orações / Rosário** — Pai Nosso, Ave Maria, Santo Rosário com os 20 mistérios, terços (São Rafael, São Bento, São José) etc.; cada oração concluída alimenta o dashboard.
- **Liturgia do dia** — leituras, salmo, evangelho, cor litúrgica e santo do dia (fonte externa, com cache por dia).
- **Novenas** — controle dos dias 1–9 de cada novena.
- **Intenções** — intenções de oração com tipo, status (rezando/atendida) e ligação com novena/oração.
- **Diário espiritual** — registro diário, gratidão e exame de consciência.
- **Conquistas** — estatísticas de progresso, streak atual e recorde, destaques na Bíblia, livros lidos, intenções atendidas.
- **Perfil / tema** — nome de exibição, tema preto/branco, lembretes de oração.

## Ações do servidor (API interna)

| Área | Ações |
|---|---|
| Dashboard | `getdashboard`, `logprayer`, `setdailygoal`, `getachievements` |
| Santos | `listsaints`, `addsaint`, `seedsaints`, `setchosensaint` |
| Bíblia | `getbibleindex`, `getchapter`, `sethighlight`, `gethighlights` |
| Plano de leitura | `getreadingprofile`, `savebooksread`, `startplan`, `markplanday`, `clearplan` |
| Liturgia | `getliturgy` |
| Novenas | `getnovenaprogress`, `marknovenaday`, `resetnovena` |
| Intenções | `listintentions`, `addintention`, `setintentionstatus`, `deleteintention` |
| Diário | `listjournaldays`, `getjournalentry`, `savejournalentry` |
| Perfil | `getprofile`, `setusername`, `settheme`, `getreminders`, `savereminders` |

## Dados

- **Públicos (neste repositório):** identificação dos 11 santos em [`../data/santos.json`](../data/santos.json) e imagens/GIFs em [`../assets/santos/`](../assets/santos/).
- **Pessoais (só no app, nunca no GitHub):** intenções, diário espiritual, progresso/streaks, marcações na Bíblia, nome e preferências.
- **Externos com cache:** texto da Bíblia Ave-Maria (baixado na primeira utilização) e liturgia diária.

## Histórico

- **v1** — criação: 3 santos, Bíblia Ave-Maria com marca-texto, aba de orações e dashboard que cresce a cada oração.
- **v2–v4** — banner com santo aleatório e frase, aba "Escolha seu Santo".
- **v5–v7** — ícone/intro com a mão da Santíssima Trindade (imagem exata do Caio, 2D preto e branco).
- **v8** — +3 santos (Santa Joana d'Arc, São Tomás de Aquino, Nossa Senhora do Perpétuo Socorro), total 10.
- **v9–v10** — Nossa Senhora de Guadalupe como 11ª santa, com imagem e GIF exatos enviados pelo Caio.
