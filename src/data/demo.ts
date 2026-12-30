/**
 * DADOS DEMONSTRATIVOS (FICTÍCIOS)
 *
 * Tudo neste arquivo é exemplo: aluna, datas, feedbacks, indicadores e títulos de módulos.
 * A estrutura (3 níveis × 6 módulos × 4 semanas, 5 competências, VARK, 5 etapas do encontro)
 * segue a metodologia da professora Alessandra. Os títulos dos módulos vêm da estrutura
 * curricular oficial dela; os temas das semanas são exemplos.
 *
 * Na próxima fase este arquivo é trocado por um banco de dados (ver docs/roadmap.md).
 */

export type CompetencyId = 'speaking' | 'listening' | 'reading' | 'writing' | 'use-of-language'
export type Stage = 'Inicial' | 'Em desenvolvimento' | 'Consolidando' | 'Autônomo'
export const STAGES: Stage[] = ['Inicial', 'Em desenvolvimento', 'Consolidando', 'Autônomo']

export type ModuleStatus = 'done' | 'current' | 'next'

export interface Module {
  number: number
  title: string
  summary: string
  status: ModuleStatus
}

export interface Level {
  id: 'starter' | 'intermediate' | 'upper'
  name: string
  cefr: string
  description: string
  status: 'Concluído' | 'Nível atual' | 'Próximo'
  modules: Module[]
}

export const teacher = { name: 'Alessandra', initials: 'AL' }

export const student = {
  firstName: 'Mariana',
  fullName: 'Mariana Costa',
  initials: 'MC',
  email: 'mariana@email.com',
  since: 'mar 2026',
  levelId: 'intermediate' as Level['id'],
  levelLabel: 'Intermediate · B1',
  currentModule: 3,
  currentWeek: 2,
  cycleWeek: 10,
  cycleWeeks: 24,
  goals: [
    'Viajar sozinha com segurança',
    'Participar de reuniões com clientes internacionais',
    'Falar sem traduzir mentalmente',
  ],
  vark: [
    { name: 'Visual', value: 0.4 },
    { name: 'Aural', value: 0.15 },
    { name: 'Read/Write', value: 0.15 },
    { name: 'Kinesthetic', value: 0.3 },
  ],
}

export const cycleProgress = student.cycleWeek / student.cycleWeeks

export const levels: Level[] = [
  {
    id: 'starter',
    name: 'Starter',
    cefr: 'A0/A1',
    description: 'Apresentar-se, rotina, lugares, pedidos, passado e planos simples.',
    status: 'Concluído',
    modules: [
      ['Getting Started', 'Apresentações, cumprimentos e dados pessoais.'],
      ['My Everyday Life', 'Rotina, horários e hábitos.'],
      ['Around Town', 'Lugares, direções e compras.'],
      ['Food & Social Life', 'Pedir comida, convites e encontros.'],
      ['Past Experiences', 'Fim de semana, viagens e lembranças.'],
      ['Plans & Projects', 'Planos e projeto final do nível.'],
    ].map(([title, summary], i) => ({ number: i + 1, title, summary, status: 'done' as const })),
  },
  {
    id: 'intermediate',
    name: 'Intermediate',
    cefr: 'B1',
    description: 'Comunicar-se com mais autonomia em situações reais de trabalho, estudo e viagem.',
    status: 'Nível atual',
    modules: [
      ['Work & Study Life', 'Falar sobre rotina profissional e acadêmica.'],
      ['Telling Stories', 'Narrar experiências passadas com detalhes e sequência.'],
      ['Travel & Problem Solving', 'Resolver imprevistos em viagens e hospedagem.'],
      ['Opinions & Discussions', 'Expressar, justificar e defender pontos de vista.'],
      ['Health & Wellbeing', 'Conversar sobre hábitos, saúde e bem-estar.'],
      ['Future Goals & Plans', 'Planejar e apresentar objetivos · projeto final do nível.'],
    ].map(([title, summary], i) => ({
      number: i + 1,
      title,
      summary,
      status: i < 2 ? ('done' as const) : i === 2 ? ('current' as const) : ('next' as const),
    })),
  },
  {
    id: 'upper',
    name: 'Upper-Intermediate / Advanced Development',
    cefr: 'B2+',
    description: 'Comunicação profissional, argumentação e fluência independente.',
    status: 'Próximo',
    modules: [
      ['Professional Communication', 'E-mails, ligações e reuniões profissionais.'],
      ['Debates & Persuasion', 'Argumentar, concordar e discordar com nuance.'],
      ['Media & Culture', 'Notícias, séries, cultura e opinião.'],
      ['Complex Narratives', 'Histórias com tempos verbais variados.'],
      ['Presentations & Meetings', 'Apresentar ideias e conduzir reuniões.'],
      ['Independent Fluency Project', 'Projeto autoral de fluência.'],
    ].map(([title, summary], i) => ({ number: i + 1, title, summary, status: 'next' as const })),
  },
]

export const currentModule = {
  number: 3,
  title: 'Travel & Problem Solving',
  description:
    'Explicar um problema, pedir esclarecimento e negociar uma solução em inglês, com calma e educação.',
  objectives: [
    'Fazer check-in e resolver problemas em hotéis e aeroportos',
    'Fazer pedidos e reclamações de forma educada',
    'Compreender anúncios e instruções em viagens',
    'Escrever e-mails curtos de solicitação',
  ],
  competencies: ['Speaking', 'Listening', 'Writing', 'Use of Language'],
  practicalResult:
    'Simular uma viagem do check-in ao check-out resolvendo três imprevistos — inteiramente em inglês.',
  weeks: [
    { number: 1, title: 'At the airport', summary: 'Check-in, embarque e atrasos', status: 'done' as ModuleStatus },
    { number: 2, title: 'Solving problems at the hotel', summary: 'Relatar problemas e fazer pedidos · aula 12 nov', status: 'current' as ModuleStatus },
    { number: 3, title: 'Getting around the city', summary: 'Transporte, direções e recomendações', status: 'next' as ModuleStatus },
    { number: 4, title: 'Review & real-life task', summary: 'Planejar uma viagem real do início ao fim', status: 'next' as ModuleStatus },
  ],
}

export const currentWeek = {
  module: 3,
  week: 2,
  title: 'Solving problems at the hotel',
  classInfo: 'Aula: qui, 12 nov · 19:00 · 55 min · Google Meet',
  vark: ['Visual', 'Kinesthetic'],
  varkNote: 'Slides com mapas visuais do vocabulário e role-plays práticos com situações reais do hotel.',
  steps: [
    { title: 'Retomada e revisão', detail: 'Vocabulário de aeroporto da semana 1: check-in, boarding pass, delay.', minutes: 8 },
    { title: 'Desenvolvimento', detail: 'Expressões para relatar problemas: “I’m afraid there’s a problem with…”', minutes: 15 },
    { title: 'Aplicação prática', detail: 'Role-play na recepção do hotel com três imprevistos.', minutes: 20 },
    { title: 'Feedback', detail: 'Retorno individual da professora sobre fluência e precisão.', minutes: 7 },
    { title: 'Continuidade', detail: 'Tarefa da semana e conexão com a semana 3.', minutes: 5 },
  ],
  grammar: {
    title: 'Polite requests: could / would',
    examples: ['“Could you change my room, please?”', '“Would it be possible to get a late check-out?”'],
  },
}

export interface Material {
  id: string
  title: string
  subtitle: string
  category: 'Slides' | 'Atividades' | 'Complementares' | 'Revisão' | 'Planejamento'
  week: number
  icon: 'slides' | 'file' | 'calendar' | 'headphones'
  /** Link externo (Google Drive). Substituir pelos links reais. */
  url: string
}

export const materials: Material[] = [
  { id: 'm1', title: 'Slides · Week 2 — At the hotel', subtitle: 'Slides da aula · Google Drive', category: 'Slides', week: 2, icon: 'slides', url: '#' },
  { id: 'm2', title: 'Role-play cards · Hotel problems', subtitle: 'Atividade · PDF', category: 'Atividades', week: 2, icon: 'file', url: '#' },
  { id: 'm3', title: 'Planejamento · Semana 2', subtitle: 'Plano semanal · objetivos e tarefas', category: 'Planejamento', week: 2, icon: 'calendar', url: '#' },
  { id: 'm4', title: 'Listening: hotel complaints', subtitle: 'Complementar · áudio + transcrição', category: 'Complementares', week: 2, icon: 'headphones', url: '#' },
  { id: 'm5', title: 'Slides · Week 1 — At the airport', subtitle: 'Slides da aula · Google Drive', category: 'Slides', week: 1, icon: 'slides', url: '#' },
  { id: 'm6', title: 'Vocabulary review · Airport', subtitle: 'Revisão · PDF', category: 'Revisão', week: 1, icon: 'file', url: '#' },
]

export const externalLinks = {
  /** Substituir pelos links reais antes de publicar. */
  googleMeet: '#',
  driveFolder: '#',
  yellowfox: '#',
  whatsapp: '#',
  studentGroup: '#',
  contract: '#',
}

export const pendingActivities = [
  { id: 'a1', title: 'Write an email to the hotel', subtitle: 'Writing · entregar até 12 nov', icon: 'pen' as const },
  { id: 'a2', title: 'Airport announcements', subtitle: 'Listening · prática de 15 min', icon: 'headphones' as const },
]

export const nextClass = {
  weekday: 'QUI',
  day: '12',
  dateLabel: 'Qui, 12 nov',
  time: '19:00 – 19:55',
  topic: 'Solving problems at the hotel',
  context: 'Módulo 3 · Semana 2 · com a Prof. Alessandra',
  relative: 'Amanhã',
}

/** Calendário de novembro/2026 — 1º de novembro é domingo. */
export const calendar = {
  monthLabel: 'Novembro 2026',
  firstWeekday: 0,
  days: 30,
  today: 11,
  selected: 12,
  classes: [5, 12, 19, 26],
  makeups: [7],
}

export const classHistory = [
  { id: 'h1', title: 'Sáb, 7 nov · Reposição', subtitle: 'Telling Stories review · gravação ↗', icon: 'video' as const, recording: '#' },
  { id: 'h2', title: 'Qui, 5 nov · Week 1 — At the airport', subtitle: 'Resumo, gravação e frases', icon: 'video' as const, recording: '#' },
  { id: 'h3', title: 'Qui, 29 out · Desmarcada', subtitle: 'Reposta em 7 nov', icon: 'refresh' as const },
]

export interface Competency {
  id: CompetencyId
  name: string
  description: string
  stage: Stage
  updated: string
  history: { label: string; month: string; stage: Stage | null }[]
  feedback: string
  strengths: string[]
  toDevelop: string[]
  nextFocus: string
}

const hist = (s: Stage, m1: Stage, m2: Stage) => [
  { label: 'Starter', month: 'ago', stage: s },
  { label: 'Módulo 1', month: 'set', stage: m1 },
  { label: 'Módulo 2', month: 'out', stage: m2 },
  { label: 'Módulo 3', month: 'em curso', stage: null },
]

export const competencies: Competency[] = [
  {
    id: 'speaking',
    name: 'Speaking',
    description: 'Comunicar-se oralmente com fluência e clareza.',
    stage: 'Consolidando',
    updated: 'Módulo 2 · out 2026',
    history: hist('Em desenvolvimento', 'Em desenvolvimento', 'Consolidando'),
    feedback:
      'Você já sustenta conversas sobre experiências passadas com naturalidade. Em situações inesperadas ainda pausa para buscar palavras — vamos treinar estratégias de reformulação.',
    strengths: ['Narrativas com sequência clara', 'Pronúncia segura do vocabulário de viagem', 'Disposição para arriscar em role-plays'],
    toDevelop: ['Reformular quando faltar uma palavra', 'Conectores de contraste: however, although', 'Entonação em perguntas indiretas'],
    nextFocus: 'Foco no Módulo 3: role-plays de resolução de problemas.',
  },
  {
    id: 'listening',
    name: 'Listening',
    description: 'Compreender falas em diferentes contextos e sotaques.',
    stage: 'Em desenvolvimento',
    updated: 'Módulo 2 · out 2026',
    history: hist('Inicial', 'Em desenvolvimento', 'Em desenvolvimento'),
    feedback: 'Boa compreensão de diálogos lentos. Anúncios rápidos ainda pedem repetição — vamos praticar com áudios reais de aeroporto.',
    strengths: ['Entende a ideia geral de diálogos', 'Usa contexto para deduzir palavras'],
    toDevelop: ['Falas rápidas e sotaques variados', 'Números e horários em anúncios'],
    nextFocus: 'Prática semanal de 15 min com anúncios de viagem.',
  },
  {
    id: 'reading',
    name: 'Reading',
    description: 'Entender textos do cotidiano e do seu interesse.',
    stage: 'Consolidando',
    updated: 'Módulo 2 · out 2026',
    history: hist('Em desenvolvimento', 'Consolidando', 'Consolidando'),
    feedback: 'Lê e-mails e textos curtos com autonomia. Próximo passo: textos mais longos sobre temas de trabalho.',
    strengths: ['Leitura de e-mails e mensagens', 'Identifica informações específicas'],
    toDevelop: ['Textos longos e opinativos', 'Vocabulário de negócios'],
    nextFocus: 'Ler avaliações de hotéis e comparar opiniões.',
  },
  {
    id: 'writing',
    name: 'Writing',
    description: 'Produzir mensagens e textos com clareza e adequação.',
    stage: 'Em desenvolvimento',
    updated: 'Módulo 2 · out 2026',
    history: hist('Inicial', 'Em desenvolvimento', 'Em desenvolvimento'),
    feedback: 'Mensagens claras e objetivas. Vamos trabalhar o tom formal e a organização em parágrafos.',
    strengths: ['Frases claras e diretas', 'Bom uso de vocabulário recente'],
    toDevelop: ['Tom formal em e-mails', 'Organização em parágrafos'],
    nextFocus: 'Tarefa: e-mail ao hotel com pedido e reclamação.',
  },
  {
    id: 'use-of-language',
    name: 'Use of Language',
    description: 'Usar gramática e vocabulário em contexto.',
    stage: 'Em desenvolvimento',
    updated: 'Módulo 2 · out 2026',
    history: hist('Inicial', 'Em desenvolvimento', 'Em desenvolvimento'),
    feedback: 'Domina o passado simples em narrativas. Vamos consolidar pedidos educados com could/would.',
    strengths: ['Past simple em narrativas', 'Perguntas diretas'],
    toDevelop: ['Polite requests: could / would', 'Perguntas indiretas'],
    nextFocus: 'Gramática em contexto: pedidos educados no hotel.',
  },
]

export type AchievementStatus = 'Unlocked' | 'In progress' | 'Locked'
export const achievements: { name: string; status: AchievementStatus }[] = [
  { name: 'First Conversation', status: 'Unlocked' },
  { name: 'Everyday Communicator', status: 'Unlocked' },
  { name: 'Storyteller', status: 'Unlocked' },
  { name: 'Problem Solver', status: 'In progress' },
  { name: 'Independent Speaker', status: 'Locked' },
  { name: 'Level Completed', status: 'Locked' },
]

export const milestones = [
  { title: 'Módulo 2 concluído · Telling Stories', subtitle: 'out 2026' },
  { title: 'Módulo 1 concluído · Work & Study Life', subtitle: 'set 2026 · desbloqueou Storyteller' },
  { title: 'Nível Starter · A0/A1 finalizado', subtitle: 'ago 2026 · Level Completed (Starter)' },
]

export const certificates = [
  { title: 'Certificado · Starter A0/A1', subtitle: 'Emitido em ago 2026 · PDF', available: true },
  { title: 'Certificado · Intermediate B1', subtitle: 'Disponível ao concluir o nível', available: false },
]

export const reports = [
  { title: 'Relatório de desenvolvimento · Módulo 2', subtitle: 'out 2026 · PDF' },
  { title: 'Relatório de desenvolvimento · Módulo 1', subtitle: 'set 2026 · PDF' },
]

export const journeyHistory = [
  { title: 'Módulo 2 · Telling Stories', subtitle: 'Concluído em out 2026', icon: 'check' as const },
  { title: 'Módulo 1 · Work & Study Life', subtitle: 'Concluído em set 2026', icon: 'check' as const },
  { title: 'Starter · A0/A1 finalizado', subtitle: 'Certificado emitido · ago 2026', icon: 'certificate' as const },
]
