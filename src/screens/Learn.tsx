import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Check, Eye, Mic, PenLine, Play, Square, Volume2 } from 'lucide-react'
import {
  Badge,
  Bullet,
  CAN_DO_LABELS,
  CanDoMeter,
  TEACHER_LABELS,
  FeedbackState,
  ListItem,
  Progress,
  Screen,
  SectionHead,
  TeacherNote,
  TopBarBack,
} from '../components/ui'
import { teacher } from '../data/demo'
import { canDos, lesson, phrases, prepPhrases, returned } from '../data/learning'
import { dueLabel, nextBox, type Grade } from '../data/review'
import { complete, save, useSaved, type CanDoLevel } from '../data/store'

const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window

/** Voz do próprio aparelho: não precisa de arquivo de áudio. */
function Listen({ text }: { text: string }) {
  if (!canSpeak) return null
  return (
    <button
      className="icon-btn"
      aria-label={`Ouvir: ${text}`}
      onClick={() => {
        const u = new SpeechSynthesisUtterance(text)
        u.lang = 'en-US'
        u.rate = 0.9
        speechSynthesis.cancel()
        speechSynthesis.speak(u)
      }}
    >
      <Volume2 size={20} strokeWidth={1.75} />
    </button>
  )
}

/* ---------- Antes da aula ---------- */
export function Prepare() {
  const navigate = useNavigate()
  return (
    <Screen flush>
      <TopBarBack title="Preparar · 5 min" to="/app" />
      <div className="stack g24 pad">
        <div className="stack g8">
          <h2 className="t-h1">Quinta você vai resolver problemas em um hotel</h2>
          <p className="t-body c-muted">Ouça e repita em voz alta. Não precisa decorar: a ideia é chegar com o ouvido aquecido.</p>
        </div>
        <section className="stack g12">
          {prepPhrases.map((p) => (
            <div key={p.id} className="card paper row g12">
              <span className="stack g4 grow">
                <span className="t-h3" lang="en">
                  {p.en}
                </span>
                <span className="t-small c-muted">{p.pt}</span>
              </span>
              <Listen text={p.en} />
            </div>
          ))}
        </section>
        <section className="card card--gold g8">
          <h3 className="t-h3">Pense antes da aula</h3>
          <p className="t-body">O que já deu errado em uma viagem sua? A aula começa por essa história.</p>
        </section>
        <button
          className="btn btn--primary"
          onClick={() => {
            complete('preparar')
            navigate('/app')
          }}
        >
          Concluir preparação
        </button>
      </div>
    </Screen>
  )
}

/* ---------- Revisão espaçada ---------- */
export function Review() {
  const { boxes } = useSaved()
  const [i, setI] = useState(0)
  const [open, setOpen] = useState(false)
  const card = phrases[i]

  const grade = (g: Grade) => {
    save({ boxes: { ...boxes, [card.id]: nextBox(boxes[card.id] ?? 0, g) } })
    setOpen(false)
    setI(i + 1)
    if (i + 1 === phrases.length) complete('revisar')
  }

  if (!card)
    return (
      <Screen flush>
        <TopBarBack title="Revisar" to="/app" />
        <div className="stack g24 pad">
          <FeedbackState
            kind="success"
            title="Revisão feita"
            text="As frases difíceis voltam amanhã. As que você lembrou voltam mais tarde."
            action={
              <Link className="btn btn--primary" to="/app">
                Voltar para a semana
              </Link>
            }
          />
          <Link className="btn btn--tertiary" to="/caderno">
            Ver no caderno
          </Link>
        </div>
      </Screen>
    )

  const box = boxes[card.id] ?? 0
  return (
    <Screen flush>
      <TopBarBack title={`Revisar · ${i + 1} de ${phrases.length}`} to="/app" />
      <div className="stack g24 pad grow">
        <Progress value={(i + 1) / phrases.length} />
        <section className="card paper flash">
          <span className="t-small c-muted">{card.lesson}</span>
          <h2 className="t-h1">{card.situation}</h2>
          {open ? (
            <div className="stack g8 flash__answer">
              <div className="row g12">
                <p className="t-h2 c-lilac grow" lang="en">
                  {card.en}
                </p>
                <Listen text={card.en} />
              </div>
              <p className="t-small c-muted">{card.pt}</p>
            </div>
          ) : (
            <p className="t-body c-muted">Diga em inglês, em voz alta. Depois confira.</p>
          )}
        </section>
        {open ? (
          <div className="stack g10 push">
            <span className="t-label center">Como foi?</span>
            <div className="row g8">
              {(
                [
                  ['again', 'Não lembrei'],
                  ['almost', 'Quase'],
                  ['good', 'Lembrei'],
                ] as [Grade, string][]
              ).map(([g, label]) => (
                <button key={g} className={`grade grade--${g}`} onClick={() => grade(g)}>
                  <span className="t-label">{label}</span>
                  <span className="t-caption">{dueLabel(nextBox(box, g))}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <button className="btn btn--primary push" onClick={() => setOpen(true)}>
            <Eye size={18} /> Conferir a frase
          </button>
        )}
      </div>
    </Screen>
  )
}

/* ---------- Depois da aula: falar ou escrever ---------- */
type Rec = 'idle' | 'recording' | 'recorded' | 'blocked'

export function Practice() {
  const [mode, setMode] = useState<'speak' | 'write'>('speak')
  const [rec, setRec] = useState<Rec>('idle')
  const [url, setUrl] = useState('')
  const [text, setText] = useState('')
  const [sent, setSent] = useState(false)
  const recorder = useRef<MediaRecorder | null>(null)

  useEffect(
    () => () => {
      recorder.current?.stream.getTracks().forEach((t) => t.stop())
    },
    [],
  )
  useEffect(() => () => URL.revokeObjectURL(url), [url])

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const r = new MediaRecorder(stream)
      const chunks: Blob[] = []
      r.ondataavailable = (e) => chunks.push(e.data)
      r.onstop = () => {
        stream.getTracks().forEach((t) => t.stop())
        setUrl(URL.createObjectURL(new Blob(chunks, { type: r.mimeType })))
        setRec('recorded')
      }
      recorder.current = r
      r.start()
      setRec('recording')
    } catch {
      setRec('blocked')
    }
  }

  if (sent)
    return (
      <Screen flush>
        <TopBarBack title="Praticar" to="/app" />
        <div className="stack g24 pad">
          <FeedbackState
            kind="success"
            title="Prática concluída"
            text="Na versão com alunos, a resposta chega para a Alessandra. Nesta demonstração ela fica só no seu aparelho."
            action={
              <Link className="btn btn--primary" to="/app">
                Voltar para a semana
              </Link>
            }
          />
          <Link className="btn btn--tertiary" to="/retorno">
            Ver um exemplo de retorno
          </Link>
        </div>
      </Screen>
    )

  const ready = mode === 'speak' ? rec === 'recorded' : text.trim().length > 0
  return (
    <Screen flush>
      <TopBarBack title="Praticar · 5 min" to="/app" />
      <div className="stack g20 pad grow">
        <div className="stack g8">
          <h2 className="t-h1">O chuveiro está frio e o check-out é às 9h</h2>
          <p className="t-body c-muted">Ligue para a recepção: explique o problema, peça uma solução e agradeça.</p>
        </div>
        <section className="card card--gold g8">
          <h3 className="t-h3">Se travar, comece por aqui</h3>
          <p className="t-body-m" lang="en">
            I'm afraid there's a problem with…
          </p>
          <p className="t-body-m" lang="en">
            Would it be possible to…
          </p>
        </section>
        <div className="segmented" role="group" aria-label="Como responder">
          <button aria-pressed={mode === 'speak'} onClick={() => setMode('speak')}>
            <Mic size={18} /> Falar
          </button>
          <button aria-pressed={mode === 'write'} onClick={() => setMode('write')}>
            <PenLine size={18} /> Escrever
          </button>
        </div>
        {mode === 'speak' ? (
          <div className="stack g12 recorder" aria-live="polite">
            {rec === 'recorded' && <audio controls src={url} aria-label="Sua gravação" />}
            <button
              className={`rec-btn ${rec === 'recording' ? 'rec-btn--on' : ''}`}
              aria-label={rec === 'recording' ? 'Parar gravação' : 'Gravar resposta'}
              onClick={() => (rec === 'recording' ? recorder.current?.stop() : start())}
            >
              {rec === 'recording' ? <Square size={28} /> : <Mic size={32} strokeWidth={1.75} />}
            </button>
            <span className="t-small c-muted center">
              {rec === 'idle' && 'Toque para gravar. Pode errar: dá para regravar.'}
              {rec === 'recording' && 'Gravando. Toque para parar.'}
              {rec === 'recorded' && 'Ouça antes de enviar, ou toque para regravar.'}
              {rec === 'blocked' && 'O microfone está bloqueado aqui. Libere nas permissões do navegador ou use “Escrever”.'}
            </span>
          </div>
        ) : (
          <label className="field">
            <span className="field__label">Sua resposta em inglês</span>
            <textarea id="resposta" className="textarea" rows={5} lang="en" value={text} onChange={(e) => setText(e.target.value)} />
          </label>
        )}
        <button
          className="btn btn--primary push"
          disabled={!ready}
          onClick={() => {
            complete('praticar')
            setSent(true)
          }}
        >
          Enviar para a professora
        </button>
      </div>
    </Screen>
  )
}

/* ---------- Retorno da professora ---------- */
export function Feedback() {
  return (
    <Screen flush>
      <TopBarBack title="Retorno" to="/app" />
      <div className="stack g20 pad">
        <div className="stack g4">
          <h2 className="t-h1">{returned.task}</h2>
          <span className="t-small c-muted">{returned.kind} · exemplo</span>
        </div>
        <section className="stack g6">
          <span className="t-label">O que você disse</span>
          <p className="t-body-l c-muted" lang="en">
            “{returned.said}”
          </p>
        </section>
        <TeacherNote meta={`O que funcionou · Prof. ${teacher.name}`}>{returned.worked}</TeacherNote>
        <section className="card paper g10">
          <span className="t-small c-muted">Experimente assim</span>
          <div className="row g12">
            <p className="t-h2 grow" lang="en">
              {returned.tryThis}
            </p>
            <Listen text={returned.tryThis} />
          </div>
          <p className="t-body c-muted">{returned.why}</p>
        </section>
        <Link className="btn btn--primary" to="/praticar">
          Tentar de novo
        </Link>
        <Link className="btn btn--tertiary" to="/caderno">
          Ver no caderno
        </Link>
      </div>
    </Screen>
  )
}

/* ---------- Resumo da aula ---------- */
export function LessonSummary() {
  return (
    <Screen nav flush>
      <TopBarBack title="Resumo da aula" to="/aulas" />
      <div className="stack g24 pad">
        <div className="stack g4">
          <h2 className="t-h1" lang="en">
            {lesson.title}
          </h2>
          <span className="t-small c-muted">{lesson.date}</span>
        </div>
        <a className="video" href="#" aria-label="Assistir à gravação (link do YouTube)">
          <span className="video__play">
            <Play size={24} />
          </span>
          <span className="t-label">Assistir à gravação</span>
          <span className="t-caption c-on-dark">Abre no YouTube</span>
        </a>
        <section className="stack g10">
          <h3 className="t-h3">O que você praticou</h3>
          {lesson.did.map((d) => (
            <Bullet key={d}>{d}</Bullet>
          ))}
        </section>
        <TeacherNote meta={`Recado da Prof. ${teacher.name}`}>{lesson.feedback}</TeacherNote>
        <section className="stack g10">
          <SectionHead title="Frases para guardar" aside="2 no caderno" />
          {phrases.slice(3).map((p) => (
            <PhraseRow key={p.id} id={p.id} />
          ))}
        </section>
        <Link className="btn btn--primary" to="/eu-consigo">
          Marcar o que já consigo
        </Link>
      </div>
    </Screen>
  )
}

/* ---------- Caderno ---------- */
function PhraseRow({ id }: { id: string }) {
  const p = phrases.find((x) => x.id === id)!
  const { boxes } = useSaved()
  return (
    <div className="card paper row g12">
      <span className="stack g4 grow">
        <span className="t-h3" lang="en">
          {p.en}
        </span>
        <span className="t-small c-muted">{p.pt}</span>
        <span className="t-caption c-lilac">Revisar {dueLabel(boxes[p.id] ?? 0)}</span>
      </span>
      <Listen text={p.en} />
    </div>
  )
}

export function Notebook() {
  const groups = [...new Set(phrases.map((p) => p.lesson))]
  return (
    <Screen nav flush>
      <TopBarBack title="Meu caderno" to="/materiais" />
      <div className="stack g24 pad">
        <div className="stack g8">
          <h2 className="t-h1">{phrases.length} frases que já são suas</h2>
          <p className="t-body c-muted">Elas vêm das suas aulas e voltam para revisão na hora certa.</p>
        </div>
        <Link className="btn btn--primary" to="/revisao">
          Revisar agora · 3 min
        </Link>
        {groups.map((g) => (
          <section key={g} className="stack g10">
            <h3 className="t-h3">{g}</h3>
            {phrases
              .filter((p) => p.lesson === g)
              .map((p) => (
                <PhraseRow key={p.id} id={p.id} />
              ))}
          </section>
        ))}
      </div>
    </Screen>
  )
}

/* ---------- Autoavaliação ---------- */
export function CanDo() {
  const { canDo } = useSaved()
  return (
    <Screen nav flush>
      <TopBarBack title="Eu consigo" to="/jornada" />
      <div className="stack g20 pad">
        <div className="stack g8">
          <h2 className="t-h1">O que você já faz em inglês?</h2>
          <p className="t-body c-muted">Marque como se sente hoje. Onde você e a professora veem diferente, vocês conversam na aula.</p>
        </div>
        {canDos.map((c) => {
          const mine = canDo[c.id]
          return (
            <section key={c.id} className="card g12">
              <h3 className="t-h3">{c.text}</h3>
              <div className="segmented segmented--3" role="group" aria-label={c.text}>
                {CAN_DO_LABELS.map((l, i) => (
                  <button key={l} aria-pressed={mine === i} onClick={() => save({ canDo: { ...canDo, [c.id]: i as CanDoLevel } })}>
                    {l}
                  </button>
                ))}
              </div>
              <div className="row between g8">
                <span className="t-small c-muted">
                  {c.teacher === null ? 'A professora registra depois da aula' : `Para a Alessandra: ${TEACHER_LABELS[c.teacher]}`}
                </span>
                {c.teacher !== null && mine !== undefined && mine !== c.teacher ? (
                  <Badge tone="gold">Conversar na aula</Badge>
                ) : (
                  c.teacher !== null && <CanDoMeter level={c.teacher} />
                )}
              </div>
            </section>
          )
        })}
        <ListItem title="Ver as cinco competências" subtitle="Registro da professora por módulo" icon={Check} to="/progresso" />
      </div>
    </Screen>
  )
}
