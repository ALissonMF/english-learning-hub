# English Learning Hub

> **English for your actual life.**

Aplicativo do aluno da **professora Alessandra**: aulas particulares de inglês online, individuais e personalizadas, com encontros semanais de 55 minutos pelo Google Meet. O app centraliza a jornada do aluno: próxima aula, módulo e semana atuais, materiais, evolução nas cinco competências, conquistas e perfil.

- **Design (Figma):** https://www.figma.com/design/H65jjHbXnq8xPwL3HGbW7i — briefing, user flow, arquitetura de informação, wireframes, Design System, telas de alta fidelidade e protótipo
- **Stack:** React 18 + TypeScript + Vite · React Router (HashRouter) · lucide-react
- **Status:** `v0.1` — front-end navegável com **dados demonstrativos (fictícios)**, ainda sem backend

---

## Rodando localmente

Requisito: **Node.js 20+**

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (normalmente http://localhost:5173).

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento com recarregamento automático |
| `npm run build` | Checagem de tipos + build de produção em `dist/` |
| `npm run preview` | Serve o build de produção localmente |

**Login de demonstração:** qualquer e-mail válido e uma senha com 8 ou mais caracteres.

---

## Publicando no GitHub Pages

O repositório já traz o workflow `.github/workflows/deploy.yml`.

1. Crie o repositório no GitHub e envie o código para a branch `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: English Learning Hub v0.1"
   git branch -M main
   git remote add origin https://github.com/<usuario>/english-learning-hub.git
   git push -u origin main
   ```
2. No GitHub, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
3. A cada push na `main`, o site é publicado em `https://<usuario>.github.io/english-learning-hub/`.

Funciona também em Vercel, Netlify ou Cloudflare Pages: comando de build `npm run build`, pasta de saída `dist`.

**No celular:** abra o site e use *Adicionar à tela inicial*. O app abre em tela cheia, como um aplicativo (PWA básico, via `manifest.webmanifest`).

---

## Estrutura

```
├─ .github/workflows/deploy.yml   # deploy automático no GitHub Pages
├─ docs/                          # documentação de produto e design
├─ public/                        # ícone e manifest (PWA)
└─ src/
   ├─ components/ui.tsx           # componentes do Design System
   ├─ data/demo.ts                # ⚠ dados demonstrativos — trocar por dados reais
   ├─ screens/                    # as 15 telas do app
   │  ├─ Auth.tsx                 # Splash, Boas-vindas, Login, Recuperar senha
   │  ├─ Home.tsx
   │  ├─ Journey.tsx              # Minha Jornada, Módulo, Conteúdo da semana
   │  ├─ Materials.tsx
   │  ├─ Classes.tsx              # Minhas Aulas (calendário, reposições, histórico)
   │  ├─ Progress.tsx             # Meu Progresso, Competência, Conquistas
   │  └─ Profile.tsx
   ├─ styles/tokens.css           # tokens (cores, espaços, raios, sombras) = variáveis do Figma
   └─ styles/global.css
```

## Rotas

| Rota | Tela |
|---|---|
| `#/` | Splash (vai para Boas-vindas após 1,6 s) |
| `#/boas-vindas` · `#/login` · `#/recuperar-senha` | Autenticação |
| `#/app` | Home |
| `#/jornada` → `#/jornada/modulo/3` → `#/jornada/modulo/3/semana/2` | Jornada → Módulo → Semana |
| `#/materiais` | Materiais de estudo |
| `#/aulas` | Minhas Aulas |
| `#/progresso` → `#/progresso/speaking` | Meu Progresso → Competência |
| `#/conquistas` | Conquistas & Certificados |
| `#/perfil` | Meu Perfil |

---

## Antes de usar com alunos reais

- [ ] Trocar os títulos e objetivos dos módulos em `src/data/demo.ts` pela estrutura curricular real da professora
- [ ] Trocar os links `#` (Google Meet, Google Drive, Yellowfox Student Portal) pelos links reais
- [ ] Implementar backend e autenticação de verdade (ver [docs/roadmap.md](docs/roadmap.md)). **Hoje o login é apenas demonstrativo.**
- [ ] Retirar os selos "Dado fictício" quando os dados forem reais
- [ ] Escolher uma licença (ex.: MIT) se o código for público

## Documentação

- [Briefing e pesquisa](docs/briefing.md)
- [Arquitetura de informação e fluxos](docs/arquitetura.md)
- [Design System](docs/design-system.md)
- [Estrutura curricular](docs/curriculo.md)
- [Roadmap técnico](docs/roadmap.md)
