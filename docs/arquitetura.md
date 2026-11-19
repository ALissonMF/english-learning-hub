# Arquitetura de informação e fluxos

## Navegação

Uma navegação inferior fixa com cinco destinos: **Home · Jornada · Aulas · Materiais · Perfil**.
**Meu Progresso** e **Conquistas & Certificados** são áreas de segundo nível, acessíveis pela Home e pela Jornada. Nelas, a aba Jornada fica ativa.

## Mapa do app

```
English Learning Hub
├─ Autenticação (antes do login)
│  ├─ Splash
│  ├─ Boas-vindas
│  ├─ Login
│  └─ Recuperar senha → Link enviado
├─ Home
│  ├─ Saudação · professora · nível · módulo · semana
│  ├─ Progresso geral do ciclo
│  ├─ Próxima aula + acesso ao Meet ↗
│  ├─ Atividades pendentes
│  ├─ Últimos materiais
│  ├─ Resumo das competências → Meu Progresso
│  └─ Atalho → Conquistas
├─ Minha Jornada
│  ├─ Níveis: Starter · Intermediate · B2+
│  ├─ Timeline dos 6 módulos
│  │  └─ Módulo → objetivos, competências, 4 semanas, resultado prático
│  │     └─ Semana → VARK, estrutura do encontro, gramática em contexto, materiais, tarefa
│  ├─ Histórico da jornada
│  ├─ Meu Progresso (2º nível)
│  │  └─ Competência → estágio, histórico, feedback, pontos fortes, a desenvolver
│  └─ Conquistas & Certificados (2º nível)
│     └─ conquistas · marcos · certificados · relatórios individuais
├─ Minhas Aulas
│  └─ calendário · próxima aula · Meet ↗ · reposições · histórico · gravações ↗
├─ Materiais
│  └─ busca · filtro por categoria · por módulo e semana · Drive ↗ · Yellowfox ↗
└─ Meu Perfil
   └─ dados pessoais · nível · objetivos · VARK · informações do curso · configurações · suporte · sair
```

## Fluxo principal

```mermaid
flowchart LR
  S[Splash] --> W[Boas-vindas] --> L[Login] --> H[Home]
  H --> J[Minha Jornada] --> M[Módulo atual] --> SW[Conteúdo da semana]
  SW --> MT[Materiais] --> A[Aulas] --> P[Meu Progresso] --> PF[Perfil]
```

## Fluxos secundários

```mermaid
flowchart TB
  L[Login] --> R[Recuperar senha] --> RS[Link enviado] --> L
  H[Home] --> C[Conquistas & Certificados]
  J[Minha Jornada] --> C
  H --> P[Meu Progresso] --> CD[Competência · detalhe]
  P --> C
  A[Aulas] -. link externo .-> GM[Google Meet]
  MT[Materiais] -. link externo .-> GD[Google Drive]
  MT -. link externo .-> YF[Yellowfox Student Portal]
  PF[Perfil] --> L
```
