import { Link } from 'react-router-dom'
import { Award, ChevronRight, Target } from 'lucide-react'
import {
  Avatar,
  Badge,
  DemoBadge,
  ICONS,
  ListItem,
  Meter,
  Progress,
  Screen,
  SectionHead,
  TextLink,
} from '../components/ui'
import {
  achievements,
  competencies,
  currentModule,
  cycleProgress,
  externalLinks,
  materials,
  nextClass,
  pendingActivities,
  student,
  teacher,
} from '../data/demo'

const greeting = () => {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export function Home() {
  const unlocked = achievements.filter((a) => a.status === 'Unlocked').length
  const inProgress = achievements.find((a) => a.status === 'In progress')
  return (
    <Screen nav>
      <header className="row g12">
        <Avatar initials={student.initials} />
        <div className="stack g4 grow">
          <h1 className="t-h2">
            {greeting()}, {student.firstName}
          </h1>
          <span className="t-small c-muted">
            Prof. {teacher.name} · {student.levelLabel.replace(' · ', ' ')}
          </span>
        </div>
        <DemoBadge />
      </header>

      <Link to="/jornada" className="card card--navy g14" aria-label="Ver minha jornada">
        <div className="row between">
          <span className="t-overline c-gold">Ciclo atual · B1</span>
          <span className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
            Semana {student.cycleWeek} de {student.cycleWeeks}
          </span>
        </div>
        <h2 className="t-h2 c-white">
          Module {currentModule.number} · {currentModule.title}
        </h2>
        <p className="t-small c-on-dark">Semana {student.currentWeek} de 4 — resolver imprevistos em viagens e hospedagem.</p>
        <div className="stack g8">
          <div className="row between">
            <span className="t-caption c-on-dark">Progresso do ciclo</span>
            <span className="t-label c-gold">{Math.round(cycleProgress * 100)}%</span>
          </div>
          <Progress value={cycleProgress} variant="dark" />
        </div>
        <div className="row g8">
          {[
            ['Nível', 'B1'],
            ['Módulo', `${student.currentModule} de 6`],
            ['Semana', `${student.currentWeek} de 4`],
          ].map(([k, v]) => (
            <span key={k} className="stat">
              <span className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
                {k}
              </span>
              <span className="t-label c-white">{v}</span>
            </span>
          ))}
        </div>
        <span className="link link--gold">
          Ver minha jornada <ChevronRight size={16} />
        </span>
      </Link>

      <section className="card">
        <div className="row between">
          <span className="t-overline c-lilac">Próxima aula</span>
          <Badge>{nextClass.relative}</Badge>
        </div>
        <Link to="/aulas" className="row g14">
          <span className="date-tile">
            <span className="t-overline c-lilac">{nextClass.weekday}</span>
            <span className="t-h2">{nextClass.day}</span>
          </span>
          <span className="stack g4 grow">
            <span className="t-h3">{nextClass.time}</span>
            <span className="t-small c-muted">55 min · Google Meet · Prof. {teacher.name}</span>
          </span>
        </Link>
        <div className="row g8 card--soft" style={{ padding: 12, borderRadius: 12 }}>
          <Target size={18} color="var(--color-lilac)" strokeWidth={1.75} />
          <span className="t-small">Tema: {nextClass.topic}</span>
        </div>
        <a className="btn btn--primary" href={externalLinks.googleMeet} target="_blank" rel="noreferrer">
          Entrar na aula
        </a>
        <p className="t-caption c-muted center">Abre o Google Meet (link externo) · disponível 10 min antes.</p>
      </section>

      <section className="stack g12">
        <SectionHead title="Atividades pendentes" aside={`${pendingActivities.length} itens`} />
        {pendingActivities.map((a) => (
          <ListItem key={a.id} title={a.title} subtitle={a.subtitle} icon={ICONS[a.icon]} to="/jornada/modulo/3/semana/2" />
        ))}
      </section>

      <section className="stack g12">
        <SectionHead title="Últimos materiais" aside={<TextLink to="/materiais">Ver todos</TextLink>} />
        {materials.slice(0, 2).map((m) => (
          <ListItem key={m.id} title={m.title} subtitle={m.subtitle} icon={ICONS[m.icon]} type="external" href={m.url} />
        ))}
      </section>

      <section className="card g14">
        <div className="row between">
          <h2 className="t-h3">Resumo das competências</h2>
          <DemoBadge />
        </div>
        {competencies.map((c) => (
          <Link key={c.id} to={`/progresso/${c.id}`} className="row g12">
            <span className="stack grow">
              <span className="t-label">{c.name}</span>
              <span className="t-caption c-muted">{c.stage}</span>
            </span>
            <Meter stage={c.stage} width={120} />
          </Link>
        ))}
        <TextLink to="/progresso">Ver meu progresso</TextLink>
      </section>

      <Link to="/conquistas" className="card card--gold row g12" style={{ flexDirection: 'row', padding: 16 }}>
        <span className="medal medal--unlocked" style={{ width: 44, height: 44 }}>
          <Award size={22} strokeWidth={1.75} />
        </span>
        <span className="stack g4 grow">
          <span className="t-label">Conquistas e certificados</span>
          <span className="t-small c-muted">
            {unlocked} de {achievements.length} conquistas · {inProgress?.name} em progresso
          </span>
        </span>
        <ChevronRight size={20} color="var(--color-gold-deep)" />
      </Link>
    </Screen>
  )
}
