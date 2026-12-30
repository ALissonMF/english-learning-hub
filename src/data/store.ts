import { useSyncExternalStore } from 'react'

/**
 * Estado do aluno guardado neste aparelho.
 * shortcut: só localStorage (não chega à professora), trocar pelo backend da v0.3 (docs/roadmap.md).
 */
export type StepId = 'preparar' | 'praticar' | 'revisar'
/** 0 = ainda não · 1 = com ajuda · 2 = sozinha */
export type CanDoLevel = 0 | 1 | 2

export interface Saved {
  done: StepId[]
  canDo: Record<string, CanDoLevel>
  boxes: Record<string, number>
  goal: string | null
  preference: string | null
  days: string[]
}

const KEY = 'elh-v2'
const EMPTY: Saved = { done: [], canDo: { c1: 2, c2: 1 }, boxes: {}, goal: null, preference: null, days: [] }

function load(): Saved {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') }
  } catch {
    return EMPTY
  }
}

let state = load()
const listeners = new Set<() => void>()

export function save(patch: Partial<Saved>) {
  state = { ...state, ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Sem armazenamento (navegação privada): o app segue funcionando nesta visita.
  }
  listeners.forEach((l) => l())
}

export function complete(step: StepId) {
  if (!state.done.includes(step)) save({ done: [...state.done, step] })
}

export const useSaved = () =>
  useSyncExternalStore(
    (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
    () => state,
  )
