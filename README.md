# ✝️ Sanctus — Aplicativo Católico

Aplicativo católico pessoal criado pelo **Caio** para acompanhar a vida de oração no dia a dia: santos que dão dicas para uma vida santa, Bíblia completa, orações, liturgia diária, novenas e metas de oração.

> **Agora o Sanctus também é um site de código aberto!** Reconstruído em HTML/CSS/JavaScript puro, com a mesma estética e interface do aplicativo original (temas Preto/Branco, Playfair Display, banner com santo e balão de fala, 6 abas). Qualquer pessoa pode acessar, usar e contribuir.

## 🌐 Acesse o site

**[app-sanctus.vercel.app](https://app-sanctus.vercel.app)** — o Sanctus publicado e aberto para todo mundo, direto no navegador.

## ✨ Funcionalidades

- **🕊️ Santos** — 13 santos com imagem e GIF próprios, história completa, citação, dia da festa, padroado e 5 dicas para uma vida santa:
  Santo Agostinho, São Bento, São Rafael Arcanjo, São José, São Miguel Arcanjo, São Gabriel Arcanjo, Nossa Senhora de Fátima, Santa Joana d'Arc, São Tomás de Aquino, Nossa Senhora do Perpétuo Socorro, Nossa Senhora de Guadalupe, São Joaquim e Santa Ana.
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
├── index.html           # o site (página única)
├── css/style.css        # temas Preto/Branco, fiéis ao app original
├── js/app.js            # telas e lógica (localStorage)
├── js/data.js           # santos, orações, mistérios, novenas, livros
├── README.md            # este arquivo
├── data/
│   └── santos.json      # dados dos 13 santos (nome, festa, padroado, citação)
├── docs/
│   └── arquitetura.md   # funcionalidades, ações do servidor e modelo de dados
└── assets/
    └── santos/
        ├── imagens/     # imagens dos santos (PNG)
        └── gifs/        # GIFs animados dos santos
```

## ▶️ Como usar o site

É um site estático, sem build: basta servir a pasta.

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Ou publique de graça:

- **Vercel**: importe este repositório (framework: Other / estático) e faça deploy.
- **GitHub Pages**: Settings → Pages → Branch `main` → pasta raiz.

No site, cada visitante tem os próprios dados (nome, streak, intenções, novenas, santo escolhido, tema) salvos no `localStorage` do navegador — nada vai para servidor.

### O que a versão web tem

- Início com banner, santo do dia/escolhido e balão de fala, progresso e ofensiva (streak)
- Descobrir: orações principais, Santo Rosário com os 20 mistérios e novenas de 9 dias
- Bíblia: os 73 livros (o texto completo da tradução Ave-Maria não está incluído por direitos da tradução)
- Igreja: liturgia do dia (API pública), os 13 santos com GIF/imagem e intenções de oração
- Escolha seu Santo e perfil (Eu) com tema Preto/Branco

O aplicativo original continua rodando no Muse (espaço **Sanctus**), com diário espiritual, exame de consciência, plano de leitura e marca-texto na Bíblia.

## 🙏 Créditos

- Projeto e devoção: **Caio**
- Imagens e GIFs dos santos: arquivos fornecidos pelo Caio
- Bíblia: tradução Ave-Maria

---

*"Não estou eu aqui, que sou tua Mãe? Não estás sob a minha sombra e proteção?"* — Nossa Senhora de Guadalupe a São Juan Diego
