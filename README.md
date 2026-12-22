# ⚽ Várzea

**A rede social de quem joga futebol.**

O Várzea ajuda quem ama futebol a se juntar, marcar jogos, mostrar o próprio talento e subir em rankings, do bairro ao mundo.

> 🚧 **Status: em construção.** A ideia já foi validada em um protótipo navegável. Este repositório contém a base técnica da versão real, que ainda será desenvolvida.

---

## 💡 A ideia

Marcar pelada é bagunça e ninguém tem o histórico do que joga. O Várzea resolve isso com:

- 📍 **Locais:** cadastro de quadras, society e campos, públicos e privados.
- 📅 **Calendário de jogos:** qualquer pessoa marca um jogo e chama quem quiser, mesmo sem conhecer. Quem entra fica confirmado.
- 🧩 **Posições e vagas:** quem marca o jogo define quantos jogam na linha e quantos ficam na reserva. As posições mudam conforme o local (campo, society ou futsal).
- 💸 **Divisão de valor:** em locais privados, informa-se o valor total e ele é dividido entre os jogadores confirmados.
- ⭐ **Notas depois da partida:** todos avaliam todos, de 1 a 5 estrelas, como jogador de linha, goleiro ou zagueiro.
- 👤 **Perfil completo:** foto, descrição, posição, pé dominante, altura, nível e publicações.
- 💬 **Feed:** publicações com curtidas, comentários e compartilhamentos, e conexões entre jogadores.
- 🎥 **Vídeos de lances:** poste seu gol ou sua defesa e concorra nos rankings.

---

## 🏆 Como funciona o ranking

Você posta o vídeo de um lance, e a comunidade decide.

> **A cada 100 curtidas no vídeo, você ganha 1 ponto.**

Os pontos concorrem em rankings de quatro níveis:

| Nível | Quem disputa |
|---|---|
| 🏘️ Municipal | jogadores da sua cidade |
| 🗺️ Estadual | jogadores do seu estado |
| 🇧🇷 Nacional | jogadores do Brasil |
| 🌎 Global | todos os jogadores |

Cada nível tem também **categorias**, como gols e defesas, para que o artilheiro, o goleiro e o zagueiro tenham onde brilhar.

As notas de 1 a 5 estrelas recebidas nas partidas formam a reputação do jogador e ficam separadas dos pontos do ranking.

---

## 🧱 Tecnologias

| Camada | Tecnologia |
|---|---|
| Aplicação | [Next.js](https://nextjs.org) e React |
| Painel e API | [Payload CMS](https://payloadcms.com) (REST e GraphQL) |
| Estilo | Tailwind CSS |
| Linguagem | TypeScript |
| Gerenciador de pacotes | pnpm |

O projeto foi iniciado com o Figma Make. Hoje ele traz o painel administrativo, em português, e as coleções de administradores, mídia, pastas e tags. As coleções do domínio do futebol ainda serão criadas.

---

## ▶️ Como rodar

Requisitos: **Node.js 24.22.3 ou superior** e **pnpm**.

```bash
pnpm install
pnpm dev
```

O app abre em `http://localhost:3000` e o painel administrativo em `http://localhost:3000/admin`.

---

## 🗺️ Roadmap

- [x] Protótipo navegável (feed, perfil, locais, jogos, notas e vídeos)
- [x] Base técnica com painel administrativo
- [ ] Coleções de dados: jogadores, locais, jogos, confirmações, avaliações, publicações, comentários e vídeos
- [ ] Cadastro e login de jogadores (Google ou celular)
- [ ] Calendário de jogos com vagas por posição e divisão de valor
- [ ] Avaliação dos colegas após a partida
- [ ] Upload de vídeos e ranking por curtidas (municipal, estadual, nacional e global)
- [ ] Mapa de quadras próximas e avisos de novas vagas
- [ ] Chat do jogo e pagamento por Pix
- [ ] Moderação, denúncia e bloqueio, e adequação à LGPD
- [ ] Aplicativo para Android e iOS

---

## 🤝 Quer participar?

O projeto está aberto a conversas com quem quer **contribuir, testar ou investir**.

Abra uma *issue* aqui no repositório ou entre em contato pelo LinkedIn.

---

Feito com paixão por futebol e com *vibe coding*. ⚽
