import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Clock, RefreshCw } from 'lucide-react'
import { Badge, DemoBadge, ICONS, ListItem, Screen, SectionHead, TextLink, TopBarLarge } from '../components/ui'
import { calendar, classHistory, externalLinks, nextClass, teacher } from '../data/demo'

type DayState = 'default' | 'today' | 'class' | 'selected' | 'makeup' | 'muted'

export function Classes() {
  const [selected, setSelected] = useState(calendar.selected)
  const cells: { n: number; muted: boolean }[] = []
  for (let i = 0; i < calendar.firstWeekday; i++) cells.push({ n: 0, muted: true })
  for (let d = 1; d <= calendar.days; d++) cells.push({ n: d, muted: false })
  let next = 1
  while (cells.length % 7 !== 0) cells.push({ n: next++, muted: true })

  const stateOf = (n: number, muted: boolean): DayState => {
    if (muted) return 'muted'
    if (n === selected) return 'selected'
    if (calendar.classes.includes(n)) return 'class'
    if (calendar.makeups.includes(n)) return 'makeup'
    if (n === calendar.today) return 'today'
    return 'default'
  }
  const selectedIsClass = calendar.classes.includes(selected) || calendar.makeups.includes(selected)

  return (
    <Screen nav flush>
      <TopBarLarge eyebrow="Minhas aulas" title="Aulas e agenda" />
      <div className="stack g20 pad">
        <span className="row g8 t-small c-muted">
          <Clock size={18} color="var(--color-lilac)" /> Aulas semanais e individuais · 55 min · Google Meet
        </span>

        <section className="card g10" style={{ padding: 16 }}>
          <div className="row between">
            <h2 className="t-h3">{calendar.monthLabel}</h2>
            <span className="row g8">
              <button className="icon-btn icon-btn--sm" aria-label="Mês anterior" disabled>
                <ChevronLeft size={18} />
              </button>
              <button className="icon-btn icon-btn--sm" aria-label="Próximo mês" disabled>
                <ChevronRight size={18} />
              </button>
            </span>
          </div>
          <div className="cal-grid" aria-hidden>
            {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
              <span key={i} className="t-caption c-subtle">
                {d}
              </span>
            ))}
          </div>
          <div className="cal-grid" role="grid" aria-label={calendar.monthLabel}>
            {cells.map((c, i) => {
              const st = stateOf(c.n, c.muted)
              return (
                <button
                  key={i}
                  className={`cal-day cal-day--${st} ${!c.muted && c.n === calendar.today && st !== 'today' ? 'cal-day--today' : ''}`}
                  onClick={() => !c.muted && setSelected(c.n)}
                  disabled={c.muted}
                  aria-label={c.muted ? undefined : `${c.n} de novembro`}
                  aria-pressed={!c.muted && c.n === selected}
                >
                  {c.n || ''}
                  <i />
                </button>
              )
            })}
          </div>
          <div className="row g16 t-caption c-muted">
            <span className="row g6"><i style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--color-lilac)' }} />Aula</span>
            <span className="row g6"><i style={{ width: 8, height: 8, borderRadius: 4, background: 'var(--color-gold)' }} />Reposição</span>
            <span className="row g6"><i style={{ width: 8, height: 8, borderRadius: 4, border: '1.5px solid var(--color-lilac)' }} />Hoje</span>
          </div>
        </section>

        {selected === calendar.selected ? (
          <section className="card">
            <div className="row between">
              <span className="t-overline c-lilac">{nextClass.dateLabel} · Próxima aula</span>
              <Badge>{nextClass.relative}</Badge>
            </div>
            <h3 className="t-h3">
              {nextClass.time} · {nextClass.topic}
            </h3>
            <p className="t-small c-muted">{nextClass.context}</p>
            <a className="btn btn--primary" href={externalLinks.googleMeet} target="_blank" rel="noreferrer">
              Entrar no Google Meet
            </a>
            <Link className="btn btn--tertiary" to="/aulas/remarcar">
              Remarcar esta aula
            </Link>
            <p className="t-caption c-muted center">Link externo · liberado 10 min antes do início.</p>
          </section>
        ) : (
          <section className="card card--soft">
            <span className="t-overline c-subtle">{selected} de novembro</span>
            <p className="t-body c-muted">
              {selectedIsClass ? 'Aula realizada — veja a gravação no histórico abaixo.' : 'Nenhuma aula neste dia.'}
            </p>
          </section>
        )}

        <section className="card card--gold g10">
          <div className="row between">
            <span className="row g8 t-h3">
              <RefreshCw size={18} color="var(--color-gold-deep)" /> Reposições
            </span>
            <DemoBadge />
          </div>
          <p className="t-small c-muted">
            Aulas desmarcadas com antecedência podem ser repostas conforme a política combinada com a professora.
          </p>
          <p className="t-body-m">Sua aula de 29 out foi reposta em sáb, 7 nov · 10:00.</p>
        </section>

        <section className="stack g10">
          <SectionHead title="Histórico de encontros" aside="Gravações" />
          {classHistory.map((h) => (
            <ListItem
              key={h.id}
              title={h.title}
              subtitle={h.subtitle}
              icon={ICONS[h.icon]}
              {...(h.id === 'h2' ? { to: '/aula' } : { type: h.recording ? ('external' as const) : ('default' as const), href: h.recording })}
            />
          ))}
        </section>

        <section className="card g10">
          <div className="row between">
            <span className="t-overline c-lilac">Comentário da última aula</span>
            <DemoBadge />
          </div>
          <p className="t-body">
            “Ótima evolução ao descrever o aeroporto. Próximo foco: perguntas indiretas.” — Prof. {teacher.name}
          </p>
          <TextLink to="/progresso">Ver meu progresso</TextLink>
        </section>
      </div>
    </Screen>
  )
}
