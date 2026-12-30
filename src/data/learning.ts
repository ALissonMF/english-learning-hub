/** Conteúdo demonstrativo do ciclo da semana (v0.2). Validar com a professora antes de usar com alunos. */

export interface Phrase {
  id: string
  /** Situação em português: o aluno tenta dizer em inglês antes de ver a frase. */
  situation: string
  en: string
  pt: string
  lesson: string
}

export const phrases: Phrase[] = [
  { id: 'p1', situation: 'O ar-condicionado do quarto não funciona. Avise a recepção com educação.', en: "I'm afraid there's a problem with the air conditioning.", pt: 'Receio que haja um problema com o ar-condicionado.', lesson: 'Semana 2 · Hotel' },
  { id: 'p2', situation: 'Peça para trocar de quarto.', en: 'Could you change my room, please?', pt: 'Você poderia trocar meu quarto, por favor?', lesson: 'Semana 2 · Hotel' },
  { id: 'p3', situation: 'Você quer sair do hotel mais tarde. Pergunte se é possível.', en: 'Would it be possible to get a late check-out?', pt: 'Seria possível fazer o check-out mais tarde?', lesson: 'Semana 2 · Hotel' },
  { id: 'p4', situation: 'Seu voo atrasou. Pergunte o novo horário.', en: 'Could you tell me the new departure time?', pt: 'Você poderia me dizer o novo horário de partida?', lesson: 'Semana 1 · Aeroporto' },
  { id: 'p5', situation: 'Sua mala não chegou. Explique no balcão.', en: "My suitcase hasn't arrived yet.", pt: 'Minha mala ainda não chegou.', lesson: 'Semana 1 · Aeroporto' },
]

export const prepPhrases = phrases.slice(0, 3)

/** Metas do módulo, em primeira pessoa. `teacher` é o registro da professora no fim da aula. */
export const canDos: { id: string; text: string; teacher: 0 | 1 | 2 | null }[] = [
  { id: 'c1', text: 'Explicar um problema no aeroporto', teacher: 2 },
  { id: 'c2', text: 'Reclamar com educação em um hotel', teacher: null },
  { id: 'c3', text: 'Negociar uma solução quando algo dá errado', teacher: null },
  { id: 'c4', text: 'Pedir esclarecimento quando não entendo', teacher: 1 },
]

export const goals = [
  { id: 'viagem', title: 'Viajar com segurança', detail: 'Aeroporto, hotel, imprevistos' },
  { id: 'trabalho', title: 'Usar no trabalho', detail: 'Reuniões, e-mails, apresentações' },
  { id: 'conversa', title: 'Conversar sem travar', detail: 'Falar sem traduzir na cabeça' },
  { id: 'estudo', title: 'Estudar ou morar fora', detail: 'Aulas, entrevistas, vida nova' },
]

/** As quatro preferências do questionário VARK, em linguagem de aluno. */
export const preferences = [
  { id: 'Visual', title: 'Ver um esquema ou imagem', detail: 'Mapas, cores, desenhos' },
  { id: 'Aural', title: 'Ouvir alguém explicando', detail: 'Áudios e conversa' },
  { id: 'Read/Write', title: 'Ler e anotar', detail: 'Textos, listas, resumos' },
  { id: 'Kinesthetic', title: 'Tentar na prática', detail: 'Simulações e exemplos reais' },
]

export const weekdays = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom']

export const lesson = {
  title: 'At the airport',
  date: 'Qui, 5 nov · 55 min',
  did: ['Explicar um atraso e uma mala perdida', 'Role-play no balcão da companhia aérea', 'Perguntas indiretas: “Could you tell me…?”'],
  feedback: 'Você explicou a mala perdida sem parar para traduzir. Na próxima, experimente “Could you tell me…” no lugar de “What is…”.',
}

export const returned = {
  task: 'Missing suitcase',
  kind: 'Speaking · enviado em 6 nov',
  said: 'Hello, my suitcase don’t arrive. What is the phone of the office?',
  worked: 'Você abriu a conversa e disse o problema logo na primeira frase. Quem atende entende na hora.',
  tryThis: 'My suitcase hasn’t arrived. Could you tell me the office phone number?',
  why: '“Hasn’t arrived” mostra que ainda está esperando. “Could you tell me” deixa o pedido educado.',
}

export const slots = [
  { id: 's1', day: 'Sex, 13 nov', time: '18:00' },
  { id: 's2', day: 'Sáb, 14 nov', time: '10:00' },
  { id: 's3', day: 'Seg, 16 nov', time: '20:00' },
]

/** Exemplos. Trocar pelos combinados reais do contrato. */
export const rules = [
  { title: 'Preciso desmarcar', text: 'Avise com antecedência pelo app e escolha outro horário livre.' },
  { title: 'Vou me atrasar', text: 'Mande uma mensagem no WhatsApp para a professora saber que você vem.' },
  { title: 'A professora desmarcou', text: 'Você recebe um aviso e a aula é reagendada em um horário bom para os dois.' },
  { title: 'É feriado', text: 'A aula muda de dia. O novo horário aparece na sua agenda.' },
  { title: 'Quero pausar ou encerrar', text: 'Fale com a professora. As condições ficam no seu contrato.' },
]
