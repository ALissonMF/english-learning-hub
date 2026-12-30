import { Link } from 'react-router-dom'
import { CircleHelp, Clock, LogOut, Route, SlidersHorizontal, Target, User, Video, Check } from 'lucide-react'
import { Avatar, Bullet, DemoBadge, ListItem, Progress, Screen, Tile, TopBarLarge } from '../components/ui'
import { student, teacher } from '../data/demo'

export function Profile() {
  return (
    <Screen nav flush>
      <TopBarLarge eyebrow="Meu perfil" title="Meu perfil" />
      <div className="stack g20 pad">
        <div className="row g14">
          <Avatar initials={student.initials} size={72} />
          <span className="stack g4 grow">
            <h2 className="t-h2">{student.fullName}</h2>
            <span className="t-small c-muted">
              Aluna desde {student.since} · {student.email}
            </span>
            <span>
              <DemoBadge />
            </span>
          </span>
        </div>

        <section className="card card--navy row g12" style={{ flexDirection: 'row', padding: 18 }}>
          <Tile icon={Route} bg="var(--color-navy2)" color="var(--color-gold)" />
          <span className="stack g4 grow">
            <span className="t-overline c-gold">Nível atual</span>
            <span className="t-h3 c-white">{student.levelLabel}</span>
            <span className="t-caption c-on-dark">
              Semana {student.cycleWeek} de {student.cycleWeeks} do ciclo
            </span>
          </span>
        </section>

        <section className="card">
          <span className="row g8 t-h3">
            <Target size={18} color="var(--color-lilac)" /> Objetivos individuais
          </span>
          {student.goals.map((g) => (
            <Bullet key={g} icon={Check} color="var(--color-lilac)">
              {g}
            </Bullet>
          ))}
        </section>

        <section className="card">
          <div className="row between">
            <h3 className="t-h3">Preferências VARK</h3>
            <DemoBadge />
          </div>
          {student.vark.map((v) => (
            <div key={v.name} className="stack g6">
              <div className="row between">
                <span className="t-label">{v.name}</span>
                <span className="t-caption c-muted">{Math.round(v.value * 100)}%</span>
              </div>
              <Progress value={v.value} />
            </div>
          ))}
          <p className="t-caption c-muted">Resultado do questionário VARK, usado pela professora para planejar cada aula.</p>
        </section>

        <section className="card">
          <h3 className="t-h3">Informações do curso</h3>
          {[
            [User, `Professora ${teacher.name}`],
            [Clock, 'Aulas individuais semanais · 55 min'],
            [Video, 'Encontros pelo Google Meet'],
            [Route, 'Ciclos de 6 meses · 6 módulos de 4 semanas'],
          ].map(([Icon, t]) => {
            const I = Icon as typeof User
            return (
              <span key={t as string} className="row g10 t-body">
                <I size={18} color="var(--color-lilac)" /> {t as string}
              </span>
            )
          })}
        </section>

        <div className="stack g10">
          <ListItem title="Dados pessoais" subtitle="Nome, e-mail e telefone" icon={User} />
          <ListItem title="Configurações" subtitle="Notificações, idioma e acessibilidade" icon={SlidersHorizontal} />
          <ListItem title="Suporte" subtitle="Falar com a professora · combinados do curso" icon={CircleHelp} to="/ajuda" />
        </div>

        <Link to="/login" className="btn btn--tertiary" style={{ color: 'var(--color-error)' }}>
          <LogOut size={18} /> Sair da conta
        </Link>
      </div>
    </Screen>
  )
}
