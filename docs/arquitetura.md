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
├─ Primeiros passos (só no primeiro acesso)
│  └─ objetivo · preferência · dias de estudo → Plano pronto
├─ Hoje (aba Home)
│  ├─ Próximo passo da semana
│  ├─ Ciclo: Preparar → Aula ao vivo ↗ → Praticar → Revisar
│  │  ├─ Praticar → Retorno da professora
│  │  └─ Revisar → Caderno
│  ├─ Próxima aula → Meet ↗ · Remarcar
│  ├─ Eu consigo
│  └─ Recado da professora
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
│  ├─ Resumo da aula
│  └─ Remarcar
├─ Materiais
│  └─ busca · filtro por categoria · por módulo e semana · Drive ↗ · Yellowfox ↗
│  └─ Caderno
└─ Meu Perfil
   └─ dados pessoais · nível · objetivos · VARK · informações do curso · configurações · suporte · sair
```

## Fluxo principal

```mermaid
flowchart LR
  S[Splash] --> W[Boas-vindas] --> L[Login] --> O[Primeiros passos] --> H[Hoje]
  H --> PR[Preparar] --> AV[Aula ao vivo] --> PT[Praticar] --> RV[Revisar] --> H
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
