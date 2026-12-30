import { Link, Navigate, useParams } from 'react-router-dom'
import {
  Award,
  BookOpen,
  ChevronRight,
  FileBadge,
  FileText,
  Flag,
  Headphones,
  Layers,
  Lock,
  Mic,
  PenLine,
  Target,
  type LucideIcon,
} from 'lucide-react'
import {
  Avatar,
  Bullet,
  DemoBadge,
  ListItem,
  Meter,
  Progress,
  Screen,
  SectionHead,
  Tile,
  TopBarBack,
} from '../components/ui'
import {
  STAGES,
  achievements,
  certificates,
  competencies,
  milestones,
  reports,
  teacher,
  type AchievementStatus,
  type CompetencyId,
} from '../data/demo'

const COMP_ICON: Record<CompetencyId, LucideIcon> = {
  speaking: Mic,
  listening: Headphones,
  reading: BookOpen,
  writing: PenLine,
  'use-of-language': Layers,
}

export function MyProgress() {
  return (
    <Screen nav flush>
      <TopBarBack title="Meu progresso" />
      <div className="stack g20 pad">
        <div className="stack g8">
          <h2 className="t-h1">Sua evolução</h2>
          <p className="t-body c-muted">
            Indicadores descritivos registrados pela professora ao fim de cada módulo — não são notas.
          </p>
          <span>
            <DemoBadge />
          </span>
        </div>

        <section className="card card--soft g10" style={{ padding: 16 }}>
          <span className="t-overline c-subtle">Escala de desenvolvimento</span>
          {STAGES.map((s) => (
            <div key={s} className="row g12">
              <Meter stage={s} width={72} />
              <span className="t-caption c-muted">{s}</span>
            </div>
          ))}
        </section>

        {competencies.map((c) => (
          <Link key={c.id} to={`/progresso/${c.id}`} className="card g12" style={{ padding: 16 }}>
            <div className="row g12">
              <Tile icon={COMP_ICON[c.id]} />
              <span className="stack g4 grow">
                <span className="t-h3">{c.name}</span>
                <span className="t-small c-muted">{c.description}</span>
              </span>
              <ChevronRight size={18} color="var(--color-subtle)" />
            </div>
            <Meter stage={c.stage} />
            <div className="row between">
              <span className="t-label c-lilac">{c.stage}</span>
              <span className="t-caption c-subtle">Atualizado: Módulo 2</span>
            </div>
          </Link>
        ))}

        <ListItem title="Relatórios individuais" subtitle="Relatórios por módulo · PDF" icon={FileBadge} to="/conquistas" />
      </div>
    </Screen>
  )
}

export function CompetencyDetail() {
  const { id } = useParams()
  const c = competencies.find((x) => x.id === id)
  if (!c) return <Navigate to="/progresso" replace />
  const Icon = COMP_ICON[c.id]
  return (
    <Screen nav flush>
      <TopBarBack title={c.name} to="/progresso" />
      <div className="stack g20 pad">
        <div className="row g14">
          <Tile icon={Icon} size={56} />
          <span className="stack g4 grow">
            <h2 className="t-h1">{c.name}</h2>
            <span className="t-small c-muted">{c.description}</span>
          </span>
        </div>

        <section className="card g10">
          <div className="row between">
            <span className="t-overline c-subtle">Estágio atual</span>
            <DemoBadge />
          </div>
          <p className="t-h2 c-lilac">{c.stage}</p>
          <Meter stage={c.stage} />
          <span className="t-caption c-muted">Registrado ao fim do {c.updated}</span>
        </section>

        <section className="card g14">
          <h3 className="t-h3">Histórico de evolução</h3>
          <div className="chart" role="img" aria-label={`Histórico: ${c.history.map((h) => `${h.label} ${h.stage ?? 'em curso'}`).join(', ')}`}>
            {c.history.map((h, i) => {
              const v = h.stage ? STAGES.indexOf(h.stage) + 1 : 0
              const isLast = i === c.history.length - 2
              return (
                <div key={h.label} className="chart__col">
                  <span
                    className={`chart__bar ${v === 0 ? 'chart__bar--pending' : isLast ? 'chart__bar--current' : ''}`}
                    style={{ height: (v || 1) * 30 }}
                  />
                  <span className="t-caption center">{h.label}</span>
                  <span className="t-caption c-subtle center">{h.month}</span>
                </div>
              )
            })}
          </div>
          <p className="t-caption c-muted">Altura = estágio (1 Inicial · 2 Em desenvolvimento · 3 Consolidando · 4 Autônomo).</p>
        </section>

        <section className="card card--navy g12">
          <div className="row g10">
            <Avatar initials={teacher.initials} />
            <span className="stack grow">
              <span className="t-label c-white">Feedback da professora</span>
              <span className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
                Prof. {teacher.name} · após Módulo 2
              </span>
            </span>
          </div>
          <p className="t-body c-white">“{c.feedback}”</p>
          <span className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
            Texto demonstrativo (fictício).
          </span>
        </section>

        <section className="card card--success g10">
          <h3 className="t-h3 c-success">Pontos fortes</h3>
          {c.strengths.map((s) => (
            <Bullet key={s}>{s}</Bullet>
          ))}
        </section>

        <section className="card card--gold g10">
          <h3 className="t-h3 c-gold-deep">Aspectos para desenvolver</h3>
          {c.toDevelop.map((s) => (
            <Bullet key={s} icon={Target} color="var(--color-gold-deep)">
              {s}
            </Bullet>
          ))}
        </section>

        <div className="card card--lilac row g10" style={{ flexDirection: 'row', padding: 14 }}>
          <Flag size={18} color="var(--color-lilac)" />
          <span className="t-body-m">{c.nextFocus}</span>
        </div>
      </div>
    </Screen>
  )
}

const MEDAL: Record<AchievementStatus, { cls: string; label: string; Icon: LucideIcon }> = {
  Unlocked: { cls: 'medal--unlocked', label: 'Conquistada', Icon: Award },
  'In progress': { cls: 'medal--progress', label: 'Em progresso', Icon: Award },
  Locked: { cls: 'medal--locked', label: 'Bloqueada', Icon: Lock },
}

export function Achievements() {
  const unlocked = achievements.filter((a) => a.status === 'Unlocked').length
  return (
    <Screen nav flush>
      <TopBarBack title="Conquistas" />
      <div className="stack g24 pad">
        <section className="card card--navy g12">
          <div className="row between">
            <span className="t-overline c-gold">Conquistas de aprendizagem</span>
            <DemoBadge />
          </div>
          <h2 className="t-h1 c-white">
            {unlocked} de {achievements.length} conquistadas
          </h2>
          <Progress value={unlocked / achievements.length} variant="dark" />
          <p className="t-small c-on-dark">Próxima: Problem Solver — concluir o módulo 3, Travel &amp; Problem Solving.</p>
        </section>

        <div className="ach-grid">
          {achievements.map((a) => {
            const m = MEDAL[a.status]
            return (
              <div key={a.name} className="ach">
                <span className={`medal ${m.cls}`}>
                  <m.Icon size={30} strokeWidth={1.75} />
                </span>
                <span className="t-label">{a.name}</span>
                <span className="t-caption c-muted">{m.label}</span>
              </div>
            )
          })}
        </div>

        <section className="stack g10">
          <SectionHead title="Marcos alcançados" />
          {milestones.map((m, i) => (
            <ListItem key={m.title} title={m.title} subtitle={m.subtitle} icon={i === 2 ? Award : Flag} />
          ))}
        </section>

        <section className="stack g10">
          <SectionHead title="Certificados" />
          {certificates.map((c) => (
            <ListItem
              key={c.title}
              title={c.title}
              subtitle={c.subtitle}
              icon={FileBadge}
              type={c.available ? 'external' : 'locked'}
              href={c.available ? '#' : undefined}
            />
          ))}
        </section>

        <section className="stack g10">
          <SectionHead title="Relatórios individuais" />
          {reports.map((r, i) => (
            <ListItem key={r.title} title={r.title} subtitle={r.subtitle} icon={FileText} {...(i === 0 ? { to: '/relatorio' } : { type: 'external' as const, href: '#' })} />
          ))}
        </section>
        <p className="t-caption c-subtle">Conquistas, datas e documentos demonstrativos (fictícios).</p>
      </div>
    </Screen>
  )
}
