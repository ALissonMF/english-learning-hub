import { useState } from 'react'
import { Link } from 'react-router-dom'
import { FileText, MessageCircle, Users } from 'lucide-react'
import {
  Badge,
  Bullet,
  CanDoMeter,
  Choice,
  DemoBadge,
  FeedbackState,
  ListItem,
  Meter,
  Screen,
  SectionHead,
  TeacherNote,
  TopBarBack,
} from '../components/ui'
import { competencies, externalLinks, nextClass, student, teacher } from '../data/demo'
import { canDos, rules, slots } from '../data/learning'

/* ---------- Remarcar ---------- */
export function Reschedule() {
  const [slot, setSlot] = useState<string | null>(null)
  const [sent, setSent] = useState(false)
  const chosen = slots.find((s) => s.id === slot)

  if (sent && chosen)
    return (
      <Screen nav flush>
        <TopBarBack title="Remarcar aula" to="/aulas" />
        <div className="stack g24 pad">
          <FeedbackState
            kind="success"
            title="Pedido registrado"
            text={`${chosen.day}, às ${chosen.time}. A aula de quinta só muda quando a Alessandra confirmar. Demonstração: nenhum pedido foi enviado.`}
            action={
              <Link className="btn btn--primary" to="/aulas">
                Ver minhas aulas
              </Link>
            }
          />
        </div>
      </Screen>
    )

  return (
    <Screen nav flush>
      <TopBarBack title="Remarcar aula" to="/aulas" />
      <div className="stack g20 pad">
        <div className="stack g8">
          <h2 className="t-h1">Escolha outro horário</h2>
          <p className="t-body c-muted">
            Aula atual: {nextClass.dateLabel}, {nextClass.time}
          </p>
        </div>
        <section className="card card--gold g6">
          <h3 className="t-h3">Você tem 1 reposição em novembro</h3>
          <p className="t-small">Peça até um dia antes da aula. Prazo de exemplo.</p>
        </section>
        <div className="stack g10" role="radiogroup" aria-label="Horários livres">
          {slots.map((s) => (
            <Choice key={s.id} title={s.day} detail={`${s.time} · 55 min`} checked={slot === s.id} onSelect={() => setSlot(s.id)} />
          ))}
        </div>
        <button className="btn btn--primary" disabled={!slot} onClick={() => setSent(true)}>
          Pedir este horário
        </button>
        <Link className="btn btn--tertiary" to="/ajuda">
          Nenhum horário serve
        </Link>
      </div>
    </Screen>
  )
}

/* ---------- Relatório do módulo ---------- */
export function Report() {
  return (
    <Screen nav flush>
      <TopBarBack title="Relatório" to="/conquistas" />
      <div className="stack g24 pad">
        <div className="stack g8">
          <h2 className="t-h1">Telling Stories, concluído</h2>
          <span className="row g8 wrap">
            <Badge tone="success">Módulo 2 · out 2026</Badge>
            <DemoBadge />
          </span>
        </div>
        <TeacherNote meta={`Prof. ${teacher.name}`}>
          {student.firstName}, em agosto você respondia com uma frase. Agora conta a história inteira, com começo, meio e fim. O próximo passo é fazer isso
          quando algo dá errado.
        </TeacherNote>
        <section className="card g14">
          <h3 className="t-h3">Suas cinco competências</h3>
          {competencies.map((c) => (
            <Link key={c.id} to={`/progresso/${c.id}`} className="row g12">
              <span className="stack grow">
                <span className="t-label">{c.name}</span>
                <span className="t-caption c-muted">{c.stage}</span>
              </span>
              <Meter stage={c.stage} width={120} />
            </Link>
          ))}
        </section>
        <section className="card card--success g10">
          <h3 className="t-h3">Hoje você consegue</h3>
          <Bullet>Contar o que aconteceu, na ordem</Bullet>
          <Bullet>Dar detalhes de lugar, tempo e pessoas</Bullet>
          <Bullet>Ligar as partes com first, then e after that</Bullet>
        </section>
        <section className="card g12">
          <h3 className="t-h3">Metas do módulo 3</h3>
          {canDos.slice(0, 3).map((c) => (
            <span key={c.id} className="row g12">
              <span className="t-small grow">{c.text}</span>
              <CanDoMeter level={0} />
            </span>
          ))}
        </section>
        <Link className="btn btn--primary" to="/jornada/modulo/3">
          Ir para o módulo 3
        </Link>
      </div>
    </Screen>
  )
}

/* ---------- Ajuda e combinados ---------- */
export function Help() {
  return (
    <Screen nav flush>
      <TopBarBack title="Ajuda" to="/perfil" />
      <div className="stack g24 pad">
        <div className="stack g8">
          <h2 className="t-h1">Precisa de alguma coisa?</h2>
          <p className="t-body c-muted">Dúvida de inglês, de horário ou de material: fale direto com a Alessandra.</p>
        </div>
        <section className="stack g10">
          <ListItem title="WhatsApp da professora" subtitle="Dúvidas, atrasos e retorno das atividades" icon={MessageCircle} type="external" href={externalLinks.whatsapp} />
          <ListItem title="Grupo de alunos" subtitle="Pratique com outros alunos, se quiser" icon={Users} type="external" href={externalLinks.studentGroup} />
        </section>
        <section className="stack g10">
          <SectionHead title="Combinados do curso" />
          {rules.map((r) => (
            <details key={r.title} className="faq">
              <summary className="t-label">{r.title}</summary>
              <p className="t-body c-muted">{r.text}</p>
            </details>
          ))}
          <p className="t-caption c-muted">Textos de exemplo. Os combinados reais ficam no contrato de cada aluno.</p>
        </section>
        <ListItem title="Meu contrato" subtitle="PDF · Google Drive" icon={FileText} type="external" href={externalLinks.contract} />
      </div>
    </Screen>
  )
}
