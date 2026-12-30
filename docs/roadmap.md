# Roadmap técnico

## v0.2 — Ciclo semanal de estudo (atual)

- Primeiros passos, preparar, praticar, revisar, retorno, caderno, autoavaliação, remarcar, relatório e ajuda
- Revisão espaçada e estado do aluno salvos no aparelho
- Identidade prof.4leh

## v0.1 — Front-end navegável

- 15 telas do Figma implementadas em React + TypeScript
- Dados demonstrativos em `src/data/demo.ts`
- Login apenas demonstrativo (sem autenticação real)
- Deploy estático (GitHub Pages) e PWA básico

## v0.3 — MVP com dados reais

Sugestão de stack: **Supabase** (autenticação + Postgres + storage), mantendo este front-end.

1. **Autenticação:** login por e-mail e senha e recuperação de senha via Supabase Auth. Contas criadas pela professora, sem cadastro aberto.
2. **Banco de dados:** substituir `demo.ts` por consultas. Modelo inicial:

   | Tabela | Campos principais |
   |---|---|
   | `students` | id, user_id, nome, nível atual, início do ciclo, objetivos, VARK |
   | `levels` / `modules` / `weeks` | estrutura curricular, objetivos, resultado prático |
   | `lessons` | aluno, data/hora, link do Meet, tema, status (agendada, realizada, desmarcada, reposição), link da gravação |
   | `materials` | módulo, semana, categoria, título, link externo |
   | `activities` | aluno, semana, título, competência, prazo, status |
   | `competency_records` | aluno, competência, módulo, estágio, feedback, pontos fortes, a desenvolver |
   | `achievements` / `certificates` / `reports` | aluno, tipo, data, arquivo |

3. **Segurança:** Row Level Security para que cada aluno veja apenas os próprios dados.
4. **Conteúdo pela professora:** na primeira versão, direto pelo painel do Supabase (Table Editor).

## v0.4 — Área da professora

- Telas para lançar aulas, materiais, atividades e o feedback de cada módulo
- Upload de certificados e relatórios em PDF

## Depois

- Notificações (lembrete de aula, material novo)
- Conquistas desbloqueadas automaticamente ao concluir módulos
- Integração opcional com Google Calendar para gerar os links do Meet
