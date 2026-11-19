import { useEffect } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Login, RecoverPassword, RecoverSent, Splash, Welcome } from './screens/Auth'
import { Home } from './screens/Home'
import { Journey, ModuleDetail, WeekDetail } from './screens/Journey'
import { Materials } from './screens/Materials'
import { Classes } from './screens/Classes'
import { Achievements, CompetencyDetail, MyProgress } from './screens/Progress'
import { Profile } from './screens/Profile'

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
  return (
    <HashRouter>
      <ScrollToTop />
      <div className="device">
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/boas-vindas" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/recuperar-senha" element={<RecoverPassword />} />
          <Route path="/recuperar-senha/enviado" element={<RecoverSent />} />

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
    </HashRouter>
  )
}
