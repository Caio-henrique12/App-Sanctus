# ✝️ Sanctus — Aplicativo Católico

Aplicativo católico pessoal criado pelo **Caio** para acompanhar a vida de oração no dia a dia: santos que dão dicas para uma vida santa, Bíblia completa, orações, liturgia diária, novenas e metas de oração.

> O Sanctus roda como um espaço (app web com servidor e dados salvos) dentro do Muse. Este repositório guarda a documentação do projeto, os dados dos santos e os assets (imagens e GIFs) usados no aplicativo.

## ✨ Funcionalidades

- **🕊️ Santos** — 11 santos com imagem e GIF próprios, história completa, citação, dia da festa, padroado e 5 dicas para uma vida santa:
  Santo Agostinho, São Bento, São Rafael Arcanjo, São José, São Miguel Arcanjo, São Gabriel Arcanjo, Nossa Senhora de Fátima, Santa Joana d'Arc, São Tomás de Aquino, Nossa Senhora do Perpétuo Socorro e Nossa Senhora de Guadalupe.
- **⭐ Escolha seu Santo** — o santo escolhido aparece com mais frequência no banner do dashboard, com sua frase em balão de fala.
- **📖 Bíblia Ave-Maria completa** — os 73 livros, com marca-texto colorido nos versículos.
- **🗓️ Plano de leitura** — questionário dos livros já lidos e plano dia a dia por livro.
- **🙏 Orações** — Pai Nosso, Ave Maria, Santo Rosário (com os 20 mistérios resumidos), Terço de São Rafael, Terço de São Bento, Terço de São José e mais.
- **⛪ Liturgia do dia** — leituras, salmo, evangelho, cor litúrgica e santo do dia, atualizados diariamente.
- **🕯️ Novenas** — acompanhamento dos 9 dias de cada novena.
- **💛 Intenções de oração** — cadastro de intenções (pessoa, causa, graça), ligadas a novenas/orações, com marcação de atendidas.
- **📔 Diário espiritual** — registro do dia, gratidão e exame de consciência.
- **🔥 Dashboard e conquistas** — meta diária de oração, streaks (sequência de dias), estatísticas e conquistas.
- **🎨 Tema preto/branco** e intro com a mão da Santíssima Trindade.

## 🛠️ Tecnologias

- App web full-stack (espaço do Muse): interface web + ações de servidor com banco de dados próprio
- Dados dos santos em JSON (veja [`data/santos.json`](data/santos.json))
- Assets em PNG/GIF (veja [`assets/santos/`](assets/santos/))
- Liturgia diária e texto bíblico buscados de fontes externas e cacheados

Detalhes da arquitetura e das ações do servidor em [`docs/arquitetura.md`](docs/arquitetura.md).

## 📂 Estrutura deste repositório

```
Sanctus/
├── README.md            # este arquivo
├── data/
│   └── santos.json      # dados dos 11 santos (nome, festa, padroado, citação)
├── docs/
│   └── arquitetura.md   # funcionalidades, ações do servidor e modelo de dados
└── assets/
    └── santos/
        ├── imagens/     # imagens dos santos (PNG)
        └── gifs/        # GIFs animados dos santos
```

## ▶️ Como usar

O aplicativo em si roda no Muse (espaço **Sanctus**), onde ficam salvos o progresso de oração, intenções, diário e marcações na Bíblia. Este repositório é o registro público do projeto: documentação, dados e assets.

## 🙏 Créditos

- Projeto e devoção: **Caio**
- Imagens e GIFs dos santos: arquivos fornecidos pelo Caio
- Bíblia: tradução Ave-Maria

---

*"Não estou eu aqui, que sou tua Mãe? Não estás sob a minha sombra e proteção?"* — Nossa Senhora de Guadalupe a São Juan Diego
