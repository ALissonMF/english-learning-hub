import { Link } from 'react-router-dom'
import { BookOpen, Check, ChevronRight, Mic, RefreshCw, Video, type LucideIcon } from 'lucide-react'
import { Avatar, Badge, CanDoMeter, DemoBadge, Screen, SectionHead, TeacherNote, TextLink } from '../components/ui'
import { externalLinks, nextClass, student, teacher } from '../data/demo'
import { canDos, lesson } from '../data/learning'
import { useSaved, type StepId } from '../data/store'

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

interface Step {
  id: StepId | 'aula'
  title: string
  detail: string
  time?: string
  icon: LucideIcon
  to: string
  cta?: string
  lead?: string
}

const WEEK: Step[] = [
  { id: 'preparar', title: 'Preparar', detail: '3 frases · 5 min', time: '5 min', icon: BookOpen, to: '/preparar', cta: 'Preparar agora', lead: 'Chegue na aula com 3 frases na ponta da língua' },
  { id: 'aula', title: 'Aula ao vivo', detail: `${nextClass.dateLabel} · 19:00`, icon: Video, to: '/aulas' },
  { id: 'praticar', title: 'Praticar', detail: 'Uma situação real · 5 min', time: '5 min', icon: Mic, to: '/praticar', cta: 'Praticar agora', lead: 'Resolva um problema no hotel, em voz alta' },
  { id: 'revisar', title: 'Revisar', detail: '5 frases · 3 min', time: '3 min', icon: RefreshCw, to: '/revisao', cta: 'Revisar agora', lead: 'Traga 5 frases de volta antes de esquecer' },
]

export function Home() {
  const { done, canDo } = useSaved()
  const isDone = (s: Step) => s.id !== 'aula' && done.includes(s.id)
  const next = WEEK.find((s) => s.cta && !isDone(s))
  const doneCount = WEEK.filter(isDone).length

  return (
    <Screen nav>
      <header className="row g12">
        <Avatar initials={student.initials} />
        <div className="stack grow">
          <h1 className="t-h2">
            {greeting()}, {student.firstName}
          </h1>
          <span className="t-small c-muted">Módulo 3 · semana {student.currentWeek} de 4</span>
        </div>
        <DemoBadge />
      </header>

      <section className="card card--navy g16">
        <div className="stack g6">
          <span className="t-small c-gold">{next ? `Seu próximo passo · ${next.time}` : 'Semana em dia'}</span>
          <h2 className="t-h1 c-white">{next ? next.lead : 'Tudo pronto. Até quinta, às 19:00.'}</h2>
        </div>
        {next ? (
          <Link className="btn btn--rose" to={next.to}>
            {next.cta}
          </Link>
        ) : (
          <TextLink to="/caderno" gold>
            Abrir meu caderno
          </TextLink>
        )}
      </section>

      <section className="stack g12">
        <SectionHead title="Sua semana" aside={`${doneCount} de 3 práticas`} />
        <ol className="week">
          {WEEK.map((s) => (
            <li key={s.id}>
              <Link to={s.to} className={`week__step ${s === next ? 'week__step--next' : ''}`}>
                <span className={`week__dot ${isDone(s) ? 'week__dot--done' : ''}`}>
                  {isDone(s) ? <Check size={18} /> : <s.icon size={18} strokeWidth={1.75} />}
                </span>
                <span className="stack grow">
                  <span className="t-label">{s.title}</span>
                  <span className="t-small c-muted">{isDone(s) ? 'Concluído' : s.detail}</span>
                </span>
                <ChevronRight size={18} color="var(--color-subtle)" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="card">
        <Link to="/aulas" className="row g14">
          <span className="date-tile">
            <span className="t-overline c-lilac">{nextClass.weekday}</span>
            <span className="t-h2">{nextClass.day}</span>
          </span>
          <span className="stack g4 grow">
            <span className="t-h3">{nextClass.time}</span>
            <span className="t-small c-muted">{nextClass.topic}</span>
          </span>
          <Badge>{nextClass.relative}</Badge>
        </Link>
        <div className="row g8">
          <a className="btn btn--secondary" href={externalLinks.googleMeet} target="_blank" rel="noreferrer">
            Entrar na aula
          </a>
          <Link className="btn btn--tertiary" to="/aulas/remarcar">
            Remarcar
          </Link>
        </div>
      </section>

      <Link to="/eu-consigo" className="card g12">
        <SectionHead title="Neste módulo, eu consigo" aside={<ChevronRight size={18} color="var(--color-subtle)" />} />
        {canDos.slice(0, 2).map((c) => (
          <span key={c.id} className="row g12">
            <span className="t-small grow">{c.text}</span>
            <CanDoMeter level={canDo[c.id] ?? 0} />
          </span>
        ))}
      </Link>

      <Link to="/retorno">
        <TeacherNote meta={`Prof. ${teacher.name}, sobre a última aula`}>{lesson.feedback}</TeacherNote>
      </Link>
    </Screen>
  )
}
