import { useEffect, useState, type MouseEvent } from 'react'
import { HashRouter, MemoryRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Login, RecoverPassword, RecoverSent, Splash, Welcome } from './screens/Auth'
import { Home } from './screens/Home'
import { Journey, ModuleDetail, WeekDetail } from './screens/Journey'
import { Materials } from './screens/Materials'
import { Classes } from './screens/Classes'
import { Achievements, CompetencyDetail, MyProgress } from './screens/Progress'
import { Profile } from './screens/Profile'
import { Onboarding, Plan } from './screens/Onboarding'
import { CanDo, Feedback, LessonSummary, Notebook, Practice, Prepare, Review } from './screens/Learn'
import { Help, Report, Reschedule } from './screens/Support'

/** O link de demonstração roda em um quadro que não aceita rotas no hash (npm run build:demo). */
const Router = import.meta.env.MODE === 'demo' ? MemoryRouter : HashRouter

/**
 * HashRouter mantém as rotas funcionando em hospedagem estática (GitHub Pages)
 * sem configuração de servidor.
 */
/** Cada tela abre no topo, como num app nativo. */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector('.scroll')?.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const [toast, setToast] = useState(false)
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(false), 3000)
    return () => clearTimeout(t)
  }, [toast])
  // Links ainda sem endereço (href="#") avisam em vez de abrir uma página vazia.
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest('a[href="#"]')) {
      e.preventDefault()
      setToast(true)
    }
  }
  return (
    <Router>
      <ScrollToTop />
      <div className="device" onClickCapture={onClick}>
        <div className="toast" role="status">
          {toast && <span>Demonstração: aqui abre o link real do curso.</span>}
        </div>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/boas-vindas" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/recuperar-senha" element={<RecoverPassword />} />
          <Route path="/recuperar-senha/enviado" element={<RecoverSent />} />

          <Route path="/primeiros-passos/:step" element={<Onboarding />} />
          <Route path="/plano" element={<Plan />} />
          <Route path="/preparar" element={<Prepare />} />
          <Route path="/praticar" element={<Practice />} />
          <Route path="/revisao" element={<Review />} />
          <Route path="/retorno" element={<Feedback />} />
          <Route path="/aula" element={<LessonSummary />} />
          <Route path="/caderno" element={<Notebook />} />
          <Route path="/eu-consigo" element={<CanDo />} />
          <Route path="/aulas/remarcar" element={<Reschedule />} />
          <Route path="/relatorio" element={<Report />} />
          <Route path="/ajuda" element={<Help />} />

          <Route path="/app" element={<Home />} />
          <Route path="/jornada" element={<Journey />} />
          <Route path="/jornada/modulo/:module" element={<ModuleDetail />} />
          <Route path="/jornada/modulo/:module/semana/:week" element={<WeekDetail />} />
          <Route path="/materiais" element={<Materials />} />
          <Route path="/aulas" element={<Classes />} />
          <Route path="/progresso" element={<MyProgress />} />
          <Route path="/progresso/:id" element={<CompetencyDetail />} />
          <Route path="/conquistas" element={<Achievements />} />
          <Route path="/perfil" element={<Profile />} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  )
}
