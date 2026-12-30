import type { ReactNode } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Award,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileBadge,
  FileText,
  Flag,
  Folder,
  Headphones,
  House,
  Lock,
  PenLine,
  Presentation,
  RefreshCw,
  Route,
  TriangleAlert,
  User,
  Video,
  type LucideIcon,
} from 'lucide-react'
import { STAGES, type Stage } from '../data/demo'
import alessandra from '../assets/alessandra.webp'

/* ---------- Icons used by data ---------- */
export const ICONS: Record<string, LucideIcon> = {
  slides: Presentation,
  file: FileText,
  calendar: CalendarDays,
  headphones: Headphones,
  pen: PenLine,
  video: Video,
  refresh: RefreshCw,
  check: Check,
  certificate: FileBadge,
  flag: Flag,
  award: Award,
  folder: Folder,
}

/* ---------- Layout ---------- */
export function StatusBar({ dark = false }: { dark?: boolean }) {
  return (
    <div className="statusbar" style={{ color: dark ? '#fff' : 'var(--color-navy)' }} aria-hidden>
      <span>9:41</span>
      <span>
        <i />
        <i />
        <i />
      </span>
    </div>
  )
}

export function Screen({
  children,
  nav = false,
  dark = false,
  flush = false,
}: {
  children: ReactNode
  nav?: boolean
  dark?: boolean
  flush?: boolean
}) {
  return (
    <div className={`app ${dark ? 'app--dark' : ''}`}>
      <StatusBar dark={dark} />
      <main className={`scroll fade-in ${flush ? 'scroll--flush' : ''} ${nav ? 'scroll--with-nav' : ''}`}>
        {children}
      </main>
      {nav && <BottomNav />}
    </div>
  )
}

const NAV = [
  { to: '/app', label: 'Home', icon: House },
  { to: '/jornada', label: 'Jornada', icon: Route },
  { to: '/aulas', label: 'Aulas', icon: CalendarDays },
  { to: '/materiais', label: 'Materiais', icon: Folder },
  { to: '/perfil', label: 'Perfil', icon: User },
]

/** Telas de 2º nível e a aba a que pertencem. */
const PARENT: Record<string, string> = {
  '/progresso': '/jornada',
  '/conquistas': '/jornada',
  '/eu-consigo': '/jornada',
  '/relatorio': '/jornada',
  '/aula': '/aulas',
  '/caderno': '/materiais',
  '/ajuda': '/perfil',
}

export function BottomNav() {
  const { pathname } = useLocation()
  const parent = PARENT['/' + pathname.split('/')[1]]
  return (
    <nav className="bottom-nav" aria-label="Navegação principal">
      {NAV.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => (isActive || to === parent ? 'active' : '')}
        >
          <span className="pill">
            <Icon size={22} strokeWidth={1.75} />
          </span>
          {label}
        </NavLink>
      ))}
    </nav>
  )
}

export function TopBarLarge({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <header className="topbar-large">
      <span className="t-overline c-lilac">{eyebrow}</span>
      <h1 className="t-h1">{title}</h1>
    </header>
  )
}

export function TopBarBack({ title, to }: { title: string; to?: string }) {
  const navigate = useNavigate()
  return (
    <header className="topbar-back">
      <button
        className="icon-btn"
        aria-label="Voltar"
        onClick={() => (to ? navigate(to) : navigate(-1))}
      >
        <ChevronLeft size={20} strokeWidth={1.75} />
      </button>
      <h1 className="t-h3">{title}</h1>
      <span className="spacer" />
    </header>
  )
}

/* ---------- Atoms ---------- */
type BadgeTone = 'neutral' | 'lilac' | 'gold' | 'success' | 'error'
export function Badge({ children, tone = 'lilac' }: { children: ReactNode; tone?: BadgeTone }) {
  return <span className={`badge badge--${tone}`}>{children}</span>
}

/** Identifica dados demonstrativos — obrigatório enquanto o app usa src/data/demo.ts. */
export function DemoBadge() {
  return <span className="badge badge--demo">Dado fictício</span>
}

export function Progress({ value, variant }: { value: number; variant?: 'dark' | 'gold' }) {
  const pct = Math.round(value * 100)
  return (
    <div
      className={`progress ${variant ? 'progress--' + variant : ''}`}
      role="progressbar"
      aria-valuenow={pct}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${Math.max(2, pct)}%` }} />
    </div>
  )
}

export function Meter({ stage, width }: { stage: Stage; width?: number }) {
  const idx = STAGES.indexOf(stage)
  return (
    <div className="meter" style={width ? { width, flexShrink: 0 } : undefined} aria-label={`Estágio: ${stage}`}>
      {STAGES.map((s, i) => (
        <span key={s} className={i <= idx ? 'on' : ''} />
      ))}
    </div>
  )
}

export function Avatar({ initials, size = 40 }: { initials: string; size?: number }) {
  return (
    <span className="avatar" style={{ width: size, height: size, fontSize: size > 50 ? 20 : 14 }}>
      {initials}
    </span>
  )
}

export function Tile({
  icon: Icon,
  size = 40,
  bg = 'var(--color-lilac-soft)',
  color = 'var(--color-lilac)',
}: {
  icon: LucideIcon
  size?: number
  bg?: string
  color?: string
}) {
  return (
    <span className="tile" style={{ width: size, height: size, borderRadius: size / 4, background: bg, color }}>
      <Icon size={size / 2} strokeWidth={1.75} />
    </span>
  )
}

export function TextLink({ children, to, gold }: { children: ReactNode; to: string; gold?: boolean }) {
  return (
    <Link to={to} className={`link ${gold ? 'link--gold' : ''}`}>
      {children}
      <ChevronRight size={16} strokeWidth={1.75} />
    </Link>
  )
}

export function SectionHead({ title, aside }: { title: string; aside?: ReactNode }) {
  return (
    <div className="row between g12">
      <h2 className="t-h3">{title}</h2>
      {typeof aside === 'string' ? <span className="t-caption c-muted">{aside}</span> : aside}
    </div>
  )
}

/* ---------- List item ---------- */
type ListType = 'default' | 'external' | 'locked'
export function ListItem({
  title,
  subtitle,
  icon,
  type = 'default',
  to,
  href,
}: {
  title: string
  subtitle: string
  icon: LucideIcon
  type?: ListType
  to?: string
  href?: string
}) {
  const Trailing = type === 'external' ? ExternalLink : type === 'locked' ? Lock : ChevronRight
  const content = (
    <>
      <Tile icon={icon} />
      <span className="list-item__text">
        <span className="t-label">{title}</span>
        <span className="t-small c-muted">{subtitle}</span>
      </span>
      {(to || href || type !== 'default') && <Trailing
        size={20}
        strokeWidth={1.75}
        color={type === 'external' ? 'var(--color-lilac)' : 'var(--color-subtle)'}
        aria-hidden
      />}
    </>
  )
  const cls = `list-item ${type === 'locked' ? 'list-item--locked' : ''}`
  if (type === 'locked') return <div className={cls} aria-disabled>{content}</div>
  if (href)
    return (
      <a className={cls} href={href} target="_blank" rel="noreferrer" aria-label={`${title} (link externo)`}>
        {content}
      </a>
    )
  if (to)
    return (
      <Link className={cls} to={to}>
        {content}
      </Link>
    )
  return <div className={cls}>{content}</div>
}

export function Bullet({ children, icon: Icon = Check, color = 'var(--color-success)' }: { children: ReactNode; icon?: LucideIcon; color?: string }) {
  return (
    <div className="row g10" style={{ alignItems: 'flex-start' }}>
      <Icon size={18} strokeWidth={1.75} color={color} style={{ flexShrink: 0, marginTop: 1 }} />
      <span className="t-body">{children}</span>
    </div>
  )
}

/* ---------- Feedback states ---------- */
export function FeedbackState({
  kind,
  title,
  text,
  action,
}: {
  kind: 'empty' | 'error' | 'success' | 'loading'
  title?: string
  text?: string
  action?: ReactNode
}) {
  if (kind === 'loading')
    return (
      <div className="card state g12" aria-busy>
        <div className="row g12" style={{ width: '100%' }}>
          <span className="skeleton" style={{ width: 44, height: 44, borderRadius: 22 }} />
          <span className="stack g8 grow">
            <span className="skeleton" style={{ height: 12, width: '70%' }} />
            <span className="skeleton" style={{ height: 10, width: '45%' }} />
          </span>
        </div>
        <span className="skeleton" style={{ height: 12, width: '100%' }} />
        <span className="t-caption c-muted">Carregando…</span>
      </div>
    )
  const map = {
    empty: { bg: 'var(--color-lilac-soft)', color: 'var(--color-lilac)', Icon: Folder },
    error: { bg: 'var(--color-error-soft)', color: 'var(--color-error)', Icon: TriangleAlert },
    success: { bg: 'var(--color-success-soft)', color: 'var(--color-success)', Icon: Check },
  }[kind]
  return (
    <div className="card state g12" role={kind === 'error' ? 'alert' : 'status'}>
      <span className="state__icon" style={{ background: map.bg, color: map.color }}>
        <map.Icon size={26} strokeWidth={1.75} />
      </span>
      {title && <h3 className="t-h3">{title}</h3>}
      {text && <p className="t-small c-muted">{text}</p>}
      {action}
    </div>
  )
}

export function Logo({ dark = false, size = 40 }: { dark?: boolean; size?: number }) {
  return (
    <span className="row g10">
      <span className="mark" style={{ width: size, height: size, fontSize: size > 60 ? 26 : 14 }}>
        EL
      </span>
      {size <= 60 && <span className="t-h3" style={{ color: dark ? '#fff' : 'var(--color-navy)' }}>English Learning Hub</span>}
    </span>
  )
}

/* ---------- v0.2 ---------- */
/** Recado da professora: a foto e a voz dela aparecem sempre no mesmo formato. */
export function TeacherNote({ children, meta }: { children: ReactNode; meta?: string }) {
  return (
    <figure className="note">
      <img src={alessandra} alt="" width={44} height={44} />
      <div className="stack g4 grow">
        <figcaption className="t-caption c-muted">{meta ?? 'Prof. Alessandra'}</figcaption>
        <blockquote className="t-body">{children}</blockquote>
      </div>
    </figure>
  )
}

export function Choice({ title, detail, checked, onSelect }: { title: string; detail: string; checked: boolean; onSelect: () => void }) {
  return (
    <button className="choice" role="radio" aria-checked={checked} onClick={onSelect}>
      <span className="stack grow">
        <span className="t-label">{title}</span>
        <span className="t-small c-muted">{detail}</span>
      </span>
      <span className="choice__mark">{checked && <Check size={16} strokeWidth={2.5} />}</span>
    </button>
  )
}

export const CAN_DO_LABELS = ['Ainda não', 'Com ajuda', 'Já consigo']

export const TEACHER_LABELS = ['ainda não', 'com ajuda', 'já consegue']

export function CanDoMeter({ level }: { level: number }) {
  return (
    <span className="cando" role="img" aria-label={CAN_DO_LABELS[level]}>
      {[0, 1, 2].map((i) => (
        <i key={i} className={i <= level ? 'on' : ''} />
      ))}
    </span>
  )
}
