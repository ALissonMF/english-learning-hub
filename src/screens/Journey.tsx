import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Check, ChevronRight, Flag, Target, TrendingUp, Award } from 'lucide-react'
import {
  Badge,
  Bullet,
  DemoBadge,
  ICONS,
  ListItem,
  Progress,
  Screen,
  SectionHead,
  Tile,
  TopBarBack,
  TopBarLarge,
} from '../components/ui'
import {
  achievements,
  currentModule,
  currentWeek,
  cycleProgress,
  journeyHistory,
  levels,
  materials,
  pendingActivities,
  student,
  type Level,
} from '../data/demo'

export function Journey() {
  const [levelId, setLevelId] = useState<Level['id']>(student.levelId)
  const level = levels.find((l) => l.id === levelId)!
  const isCurrent = levelId === student.levelId
  const unlocked = achievements.filter((a) => a.status === 'Unlocked').length

  return (
    <Screen nav flush>
      <TopBarLarge eyebrow="Minha jornada" title="Ciclo de 6 meses" />
      <div className="stack g24 pad">
        <div className="stack g8" role="tablist" aria-label="Níveis">
          {levels.map((l) => {
            const active = l.id === levelId
            return (
              <button
                key={l.id}
                role="tab"
                aria-selected={active}
                onClick={() => setLevelId(l.id)}
                className={`card card--tight row g12 ${active ? 'card--navy' : ''}`}
                style={{ flexDirection: 'row', padding: '12px 14px', boxShadow: active ? undefined : 'none' }}
              >
                <span className={`t-overline ${active ? 'c-gold' : 'c-lilac'}`} style={{ width: 44 }}>
                  {l.cefr}
                </span>
                <span className={`t-label grow ${active ? 'c-white' : ''}`}>{l.name}</span>
                <span className={`t-caption row g4 ${l.status === 'Concluído' ? 'c-success' : active ? 'c-on-dark' : 'c-subtle'}`}>
                  {l.status === 'Concluído' && <Check size={14} />}
                  {l.status}
                </span>
              </button>
            )
          })}
        </div>

        <section className="card g10">
          <div className="row between">
            <h2 className="t-h2">
              {level.name} · {level.cefr}
            </h2>
            <DemoBadge />
          </div>
          <p className="t-body c-muted">{level.description}</p>
          {isCurrent && (
            <>
              <div className="row between">
                <span className="t-caption c-muted">
                  Módulo {student.currentModule} de 6 · semana {student.cycleWeek} de {student.cycleWeeks}
                </span>
                <span className="t-label c-lilac">{Math.round(cycleProgress * 100)}%</span>
              </div>
              <Progress value={cycleProgress} />
            </>
          )}
        </section>

        <SectionHead title="Módulos do nível" aside="6 × 4 semanas" />
        <ol className="timeline" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {level.modules.map((m, i) => {
            const st = m.status
            const card = (
              <div
                className={`card card--tight g6 ${st === 'current' ? 'card--active' : ''} ${st === 'next' ? 'card--soft' : ''}`}
                style={st !== 'current' ? { boxShadow: 'none' } : undefined}
              >
                <div className="row between">
                  <span className={`t-overline ${st === 'next' ? 'c-subtle' : 'c-lilac'}`}>Módulo {m.number} · 4 semanas</span>
                  {st === 'done' && <Badge tone="success">Concluído</Badge>}
                  {st === 'current' && <Badge>Semana {student.currentWeek} de 4</Badge>}
                </div>
                <h3 className={`t-h3 ${st === 'next' ? 'c-muted' : ''}`}>{m.title}</h3>
                <p className="t-small c-muted">{m.summary}</p>
                {st === 'current' && (
                  <>
                    <Progress value={0.375} />
                    <span className="link">
                      Continuar módulo <ChevronRight size={16} />
                    </span>
                  </>
                )}
              </div>
            )
            return (
              <li key={m.number} className="tl-row">
                <span className="tl-rail">
                  <span className={`tl-dot tl-dot--${st === 'current' ? 'current' : st}`}>
                    {st === 'done' ? <Check size={16} /> : m.number}
                  </span>
                  {i < level.modules.length - 1 && <span className={`tl-line ${st === 'done' ? 'tl-line--done' : ''}`} />}
                </span>
                <div className="tl-body">
                  {st === 'current' && isCurrent ? <Link to={`/jornada/modulo/${m.number}`}>{card}</Link> : card}
                </div>
              </li>
            )
          })}
        </ol>

        <div className="row g12" style={{ alignItems: 'stretch' }}>
          <Link to="/progresso" className="card card--tight grow g10">
            <Tile icon={TrendingUp} size={36} />
            <span className="t-label">Meu progresso</span>
            <span className="t-caption c-muted">5 competências</span>
          </Link>
          <Link to="/conquistas" className="card card--tight grow g10">
            <Tile icon={Award} size={36} bg="var(--color-gold-soft)" color="var(--color-gold-deep)" />
            <span className="t-label">Conquistas</span>
            <span className="t-caption c-muted">
              {unlocked} de {achievements.length}
            </span>
          </Link>
        </div>

        <section className="stack g12">
          <SectionHead title="Histórico da jornada" />
          {journeyHistory.map((h) => (
            <ListItem key={h.title} title={h.title} subtitle={h.subtitle} icon={ICONS[h.icon]} />
          ))}
          <p className="t-caption c-subtle">Datas e histórico demonstrativos (fictícios).</p>
        </section>
      </div>
    </Screen>
  )
}

export function ModuleDetail() {
  const m = currentModule
  return (
    <Screen nav flush>
      <TopBarBack title={`Módulo ${m.number}`} to="/jornada" />
      <div className="stack g24 pad">
        <div className="stack g8">
          <span className="t-overline c-lilac">Intermediate B1 · Módulo {m.number} de 6</span>
          <h2 className="t-h1">{m.title}</h2>
          <p className="t-body c-muted">{m.description}</p>
          <div className="row g8 wrap">
            <Badge>Em andamento</Badge>
            <Badge tone="neutral">4 semanas</Badge>
            <DemoBadge />
          </div>
        </div>

        <div className="stack g8">
          <div className="row between">
            <span className="t-caption c-muted">1 de 4 semanas concluídas</span>
            <span className="t-caption c-lilac">Semana 2 em curso</span>
          </div>
          <Progress value={0.375} />
        </div>

        <section className="card">
          <h3 className="t-h3">Objetivos de aprendizagem</h3>
          {m.objectives.map((o) => (
            <Bullet key={o} icon={Target} color="var(--color-lilac)">
              {o}
            </Bullet>
          ))}
        </section>

        <div className="stack g10">
          <span className="t-label">Competências em foco</span>
          <div className="row wrap g8">
            {m.competencies.map((c) => (
              <Badge key={c} tone="neutral">
                {c}
              </Badge>
            ))}
          </div>
        </div>

        <section className="stack g10">
          <SectionHead title="Semanas do módulo" />
          {m.weeks.map((w) => {
            const cur = w.status === 'current'
            const inner = (
              <div
                className={`card card--tight row g14 ${cur ? 'card--active' : ''} ${w.status === 'next' ? 'card--soft' : ''}`}
                style={{ flexDirection: 'row', boxShadow: cur ? undefined : 'none' }}
              >
                <span
                  className="tile"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: w.status === 'done' ? 'var(--color-success-soft)' : cur ? 'var(--color-navy)' : 'var(--color-surface)',
                    color: w.status === 'done' ? 'var(--color-success)' : cur ? 'var(--color-gold)' : 'var(--color-subtle)',
                    border: w.status === 'next' ? '1px solid var(--color-line)' : undefined,
                  }}
                >
                  {w.status === 'done' ? <Check size={20} /> : <span className="t-label">W{w.number}</span>}
                </span>
                <span className="stack g4 grow">
                  <span className={`t-label ${w.status === 'next' ? 'c-muted' : ''}`}>{w.title}</span>
                  <span className="t-small c-muted">{w.summary}</span>
                </span>
                <ChevronRight size={18} color={w.status === 'next' ? 'var(--color-subtle)' : 'var(--color-navy)'} />
              </div>
            )
            return cur ? (
              <Link key={w.number} to={`/jornada/modulo/${m.number}/semana/${w.number}`}>
                {inner}
              </Link>
            ) : (
              <div key={w.number}>{inner}</div>
            )
          })}
        </section>

        <ListItem title="Eu consigo" subtitle="Marque o que você já faz neste módulo" icon={Check} to="/eu-consigo" />

        <section className="card card--gold g8">
          <span className="row g8 t-overline c-gold-deep">
            <Flag size={18} /> Resultado prático
          </span>
          <p className="t-body-m">{m.practicalResult}</p>
        </section>
      </div>
    </Screen>
  )
}

export function WeekDetail() {
  const w = currentWeek
  const weekMaterials = materials.filter((m) => m.week === w.week).slice(0, 2)
  return (
    <Screen nav flush>
      <TopBarBack title={`Semana ${w.week}`} to="/jornada/modulo/3" />
      <div className="stack g24 pad">
        <div className="stack g8">
          <span className="t-overline c-lilac">
            Módulo {w.module} · Semana {w.week} de 4
          </span>
          <h2 className="t-h1">{w.title}</h2>
          <span className="row g8 t-small c-muted">
            <CalendarDays size={18} color="var(--color-lilac)" /> {w.classInfo}
          </span>
        </div>

        <section className="card card--lilac g10">
          <div className="row between">
            <span className="t-overline c-lilac">Planejada para o seu perfil VARK</span>
            <DemoBadge />
          </div>
          <div className="row g8">
            {w.vark.map((v) => (
              <span key={v} className="pill-white">
                {v}
              </span>
            ))}
          </div>
          <p className="t-small">{w.varkNote}</p>
        </section>

        <section className="stack g12">
          <SectionHead title="Estrutura do encontro" aside="55 min" />
          <ol className="timeline" style={{ margin: 0, padding: 0, listStyle: 'none' }}>
            {w.steps.map((s, i) => (
              <li key={s.title} className="tl-row">
                <span className="tl-rail">
                  <span className="tl-dot tl-dot--step">{i + 1}</span>
                  {i < w.steps.length - 1 && <span className="tl-line" />}
                </span>
                <div className="tl-body stack g4" style={{ paddingTop: 4, paddingBottom: i < w.steps.length - 1 ? 18 : 0 }}>
                  <div className="row between">
                    <span className="t-label">{s.title}</span>
                    <span className="t-caption c-subtle">{s.minutes} min</span>
                  </div>
                  <p className="t-small c-muted">{s.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="card card--navy g10">
          <span className="t-overline c-gold">Gramática em contexto</span>
          <h3 className="t-h3 c-white">{w.grammar.title}</h3>
          {w.grammar.examples.map((q) => (
            <p key={q} className="quote t-body-m c-white">
              {q}
            </p>
          ))}
          <p className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
            A estrutura aparece dentro da situação comunicativa — não como lista isolada.
          </p>
        </section>

        <section className="stack g12">
          <SectionHead title="Materiais da semana" />
          {weekMaterials.map((m) => (
            <ListItem key={m.id} title={m.title} subtitle={m.subtitle} icon={ICONS[m.icon]} type="external" href={m.url} />
          ))}
          <Link to="/materiais" className="btn btn--secondary">
            Ver todos os materiais
          </Link>
        </section>

        <section className="stack g12">
          <SectionHead title="Tarefa para continuidade" />
          <ListItem title={pendingActivities[0].title} subtitle={pendingActivities[0].subtitle} icon={ICONS.pen} to="/praticar" />
        </section>
      </div>
    </Screen>
  )
}
