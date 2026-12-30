import { useEffect, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Info, Lock, Mail } from 'lucide-react'
import { FeedbackState, Logo, Progress, Screen, TopBarBack } from '../components/ui'
import { student, teacher } from '../data/demo'
import { useSaved } from '../data/store'

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

export function Splash() {
  const navigate = useNavigate()
  useEffect(() => {
    const t = setTimeout(() => navigate('/boas-vindas', { replace: true }), 1600)
    return () => clearTimeout(t)
  }, [navigate])
  return (
    <Screen dark>
      <div className="stack g20 grow" style={{ alignItems: 'center', justifyContent: 'center' }}>
        <Logo size={88} />
        <h1 className="t-h1 c-white center">English Learning Hub</h1>
        <p className="t-body-l c-gold center">English for your actual life.</p>
      </div>
      <div className="stack g12" style={{ alignItems: 'center' }}>
        <div style={{ width: 96 }}>
          <Progress value={0.6} variant="dark" />
        </div>
        <span className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
          com a professora {teacher.name}
        </span>
      </div>
    </Screen>
  )
}

export function Welcome() {
  return (
    <Screen>
      <section
        className="card card--navy"
        style={{ height: 420, padding: 28, justifyContent: 'space-between', borderRadius: 28 }}
      >
        <Logo dark />
        <div className="stack g16">
          <p className="t-display c-white">English for your actual life.</p>
          <span style={{ width: 48, height: 3, borderRadius: 2, background: 'var(--color-gold)' }} />
          <div className="row wrap g8">
            {['Aulas individuais · 55 min', 'Google Meet', 'Plano personalizado', '5 competências'].map((c) => (
              <span key={c} className="pill-outline">
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>
      <div className="stack g16" style={{ marginTop: 'auto' }}>
        <h2 className="t-h1">Seu inglês, sua jornada.</h2>
        <p className="t-body-l c-muted">
          Acompanhe aulas, materiais e sua evolução com a professora {teacher.name} — tudo em um só lugar.
        </p>
        <Link to="/login" className="btn btn--primary">
          Entrar
        </Link>
        <p className="t-caption c-muted center">O acesso é criado pela professora após a matrícula.</p>
      </div>
    </Screen>
  )
}

export function Login() {
  const { goal } = useSaved()
  const navigate = useNavigate()
  const [email, setEmail] = useState(student.email)
  const [password, setPassword] = useState(import.meta.env.MODE === 'demo' ? 'demonstracao' : '')
  const [touched, setTouched] = useState(false)
  const emailError = touched && !isEmail(email)
  const passError = touched && password.length < 8

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    // Demonstração: sem backend. Qualquer e-mail válido + senha com 8+ caracteres entra.
    if (isEmail(email) && password.length >= 8) navigate(goal ? '/app' : '/primeiros-passos/1')
  }

  return (
    <Screen flush>
      <TopBarBack title="Entrar" to="/boas-vindas" />
      <form className="stack g24 pad" onSubmit={submit} noValidate>
        <Logo />
        <div className="stack g8">
          <h2 className="t-h1">Que bom te ver de novo</h2>
          <p className="t-body c-muted">Entre com o e-mail cadastrado no curso pela professora {teacher.name}.</p>
        </div>
        <div className="stack g16">
          <label className={`field ${emailError ? 'field--error' : ''}`}>
            <span className="field__label">E-mail</span>
            <span className="field__box">
              <Mail size={20} strokeWidth={1.75} />
              <input
                type="email"
                autoComplete="email"
                placeholder="Seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={emailError}
              />
            </span>
            {emailError && <span className="field__help">Digite um e-mail válido, ex.: nome@email.com</span>}
          </label>
          <label className={`field ${passError ? 'field--error' : ''}`}>
            <span className="field__label">Senha</span>
            <span className="field__box">
              <Lock size={20} strokeWidth={1.75} />
              <input
                type="password"
                autoComplete="current-password"
                placeholder="Sua senha"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                aria-invalid={passError}
              />
            </span>
            <span className="field__help">
              {passError ? 'A senha precisa ter pelo menos 8 caracteres' : 'Mínimo de 8 caracteres'}
            </span>
          </label>
          <Link to="/recuperar-senha" className="t-label c-lilac" style={{ alignSelf: 'flex-end' }}>
            Esqueci minha senha
          </Link>
        </div>
        <button type="submit" className="btn btn--primary">
          Entrar
        </button>
        <div className="card card--soft card--tight row g10" style={{ flexDirection: 'row', alignItems: 'flex-start' }}>
          <Info size={18} strokeWidth={1.75} color="var(--color-lilac)" style={{ flexShrink: 0 }} />
          <span className="t-small c-muted">Problemas para entrar? Fale diretamente com a professora {teacher.name}.</span>
        </div>
        <p className="t-caption c-subtle center">Versão demonstrativa: use qualquer senha com 8+ caracteres.</p>
      </form>
    </Screen>
  )
}

export function RecoverPassword() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [touched, setTouched] = useState(false)
  const error = touched && !isEmail(email)
  const submit = (e: FormEvent) => {
    e.preventDefault()
    setTouched(true)
    if (isEmail(email)) navigate('/recuperar-senha/enviado')
  }
  return (
    <Screen flush>
      <TopBarBack title="Recuperar senha" />
      <form className="stack g24 pad" onSubmit={submit} noValidate>
        <span className="tile" style={{ width: 56, height: 56, borderRadius: 16 }}>
          <Mail size={26} strokeWidth={1.75} />
        </span>
        <div className="stack g8">
          <h2 className="t-h1">Esqueceu a senha?</h2>
          <p className="t-body c-muted">Informe o e-mail cadastrado. Enviaremos um link para você criar uma nova senha.</p>
        </div>
        <label className={`field ${error ? 'field--error' : ''}`}>
          <span className="field__label">E-mail</span>
          <span className="field__box">
            <Mail size={20} strokeWidth={1.75} />
            <input type="email" autoComplete="email" placeholder="Seu e-mail" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={error} />
          </span>
          <span className="field__help">{error ? 'Digite um e-mail válido, ex.: nome@email.com' : 'Use o e-mail cadastrado no curso'}</span>
        </label>
        <button type="submit" className="btn btn--primary">
          Enviar link de recuperação
        </button>
        <Link to="/login" className="btn btn--tertiary">
          Voltar para o login
        </Link>
      </form>
    </Screen>
  )
}

export function RecoverSent() {
  return (
    <Screen flush>
      <TopBarBack title="Recuperar senha" to="/login" />
      <div className="stack g24 pad" style={{ paddingTop: 80 }}>
        <FeedbackState kind="success" title="Link enviado" text="Enviamos as instruções de recuperação para o seu e-mail." />
        <Link to="/login" className="btn btn--primary">
          Voltar para o login
        </Link>
        <p className="t-caption c-muted center">Não recebeu? Confira a caixa de spam ou tente de novo em 2 minutos.</p>
      </div>
    </Screen>
  )
}
