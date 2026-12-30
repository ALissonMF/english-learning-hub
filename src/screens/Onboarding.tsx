import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { CalendarDays, Check, MessageCircle, Target } from 'lucide-react'
import { Choice, Progress, Screen, TeacherNote, Tile, TopBarBack } from '../components/ui'
import { goals, preferences, weekdays } from '../data/learning'
import { save, useSaved } from '../data/store'

const STEPS = {
  1: { title: 'Para que você quer inglês agora?', help: 'Escolha o mais urgente. Dá para mudar depois no seu perfil.' },
  2: { title: 'Como prefere começar um assunto novo?', help: 'Ajuda a professora a escolher por onde começar. Nas aulas você pratica de todos os jeitos.' },
  3: { title: 'Em quais dias cabem 10 minutos?', help: 'Pouco e espalhado funciona melhor do que muito de uma vez. Escolha pelo menos dois dias.' },
}

export function Onboarding() {
  const { step } = useParams()
  const n = Number(step) as 1 | 2 | 3
  const navigate = useNavigate()
  const saved = useSaved()
  if (!STEPS[n]) return <Navigate to="/primeiros-passos/1" replace />

  const ready = n === 1 ? !!saved.goal : n === 2 ? !!saved.preference : saved.days.length >= 2
  const toggleDay = (d: string) =>
    save({ days: saved.days.includes(d) ? saved.days.filter((x) => x !== d) : [...saved.days, d] })

  return (
    <Screen flush>
      <TopBarBack title={`Passo ${n} de 3`} to={n === 1 ? '/login' : `/primeiros-passos/${n - 1}`} />
      <div className="stack g24 pad grow">
        <Progress value={n / 3} />
        <div className="stack g8">
          <h2 className="t-h1">{STEPS[n].title}</h2>
          <p className="t-body c-muted">{STEPS[n].help}</p>
        </div>

        {n < 3 ? (
          <div className="stack g10" role="radiogroup" aria-label={STEPS[n].title}>
            {(n === 1 ? goals : preferences).map((o) => (
              <Choice
                key={o.id}
                title={o.title}
                detail={o.detail}
                checked={(n === 1 ? saved.goal : saved.preference) === o.id}
                onSelect={() => save(n === 1 ? { goal: o.id } : { preference: o.id })}
              />
            ))}
          </div>
        ) : (
          <>
            <div className="day-grid" role="group" aria-label="Dias da semana">
              {weekdays.map((d) => (
                <button key={d} className="day-btn" aria-pressed={saved.days.includes(d)} onClick={() => toggleDay(d)}>
                  {d}
                </button>
              ))}
            </div>
            <p className="t-small c-muted">Sua aula com a Alessandra é na quinta, às 19:00.</p>
          </>
        )}

        <button
          className="btn btn--primary push"
          disabled={!ready}
          onClick={() => navigate(n === 3 ? '/plano' : `/primeiros-passos/${n + 1}`)}
        >
          {n === 3 ? 'Montar meu plano' : 'Continuar'}
        </button>
      </div>
    </Screen>
  )
}

export function Plan() {
  const saved = useSaved()
  const goal = goals.find((g) => g.id === saved.goal) ?? goals[0]
  const days = weekdays.filter((d) => saved.days.includes(d))
  return (
    <Screen>
      <div className="stack g8">
        <h1 className="t-display">Seu plano está pronto</h1>
        <p className="t-body-l c-muted">Uma aula por semana e pequenos passos entre elas.</p>
      </div>
      <section className="card card--navy g16">
        <div className="stack g4">
          <span className="t-small c-on-dark">Seu objetivo</span>
          <h2 className="t-h2">{goal.title}</h2>
        </div>
        <div className="stack g12">
          {[
            [CalendarDays, 'Aula ao vivo', 'Quinta, 19:00 · 55 min'],
            [Check, 'Prática curta', days.length ? `${days.join(', ')} · 10 min` : 'Dias a escolher · 10 min'],
            [Target, 'Primeira meta', 'Reclamar com educação em um hotel'],
          ].map(([Icon, a, b]) => (
            <div key={a as string} className="row g12">
              <Tile icon={Icon as typeof Check} bg="var(--color-navy2)" color="var(--color-gold)" />
              <span className="stack grow">
                <span className="t-label c-white">{a as string}</span>
                <span className="t-small c-on-dark">{b as string}</span>
              </span>
            </div>
          ))}
        </div>
      </section>
      <TeacherNote>Vou usar suas respostas para preparar a nossa primeira aula. Até quinta!</TeacherNote>
      <div className="stack g8 push">
        <Link className="btn btn--primary" to="/app">
          Ver minha semana
        </Link>
        <Link className="btn btn--tertiary" to="/ajuda">
          <MessageCircle size={18} /> Tirar uma dúvida antes
        </Link>
      </div>
    </Screen>
  )
}
