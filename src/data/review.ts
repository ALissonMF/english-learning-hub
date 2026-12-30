/** Revisão espaçada: cada acerto afasta a próxima revisão; um erro traz a frase de volta para amanhã. */
export const INTERVALS = [1, 3, 7, 14, 30]

export type Grade = 'again' | 'almost' | 'good'

/** `box` é a posição em INTERVALS. "Quase" mantém a posição. */
export function nextBox(box: number, grade: Grade): number {
  if (grade === 'again') return 0
  if (grade === 'almost') return box
  return Math.min(box + 1, INTERVALS.length - 1)
}

export function dueLabel(box: number): string {
  const d = INTERVALS[box]
  return d === 1 ? 'amanhã' : `em ${d} dias`
}
