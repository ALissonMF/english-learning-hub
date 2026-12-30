import { useMemo, useState } from 'react'
import { ChevronDown, ExternalLink, Folder, Layers, Link2, NotebookPen, Search } from 'lucide-react'
import { FeedbackState, ICONS, ListItem, Screen, SectionHead, Tile, TopBarLarge } from '../components/ui'
import { externalLinks, materials, type Material } from '../data/demo'

const CATEGORIES = ['Todos', 'Slides', 'Atividades', 'Complementares', 'Revisão', 'Planejamento'] as const
type Category = (typeof CATEGORIES)[number]

export function Materials() {
  const [cat, setCat] = useState<Category>('Todos')
  const [query, setQuery] = useState('')

  const filtered = useMemo(
    () =>
      materials.filter(
        (m) =>
          (cat === 'Todos' || m.category === cat) &&
          (query.trim() === '' || m.title.toLowerCase().includes(query.trim().toLowerCase())),
      ),
    [cat, query],
  )
  const byWeek = (w: number): Material[] => filtered.filter((m) => m.week === w)

  return (
    <Screen nav flush>
      <TopBarLarge eyebrow="Materiais de estudo" title="Biblioteca" />
      <div className="stack g20 pad">
        <label className="field__box" style={{ height: 48 }}>
          <Search size={20} strokeWidth={1.75} />
          <input
            type="search"
            placeholder="Buscar slides, atividades, revisões…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Buscar materiais"
          />
        </label>

        <div className="row wrap g8" role="group" aria-label="Filtrar por categoria">
          {CATEGORIES.map((c) => (
            <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="list-item" style={{ cursor: 'default' }}>
          <Tile icon={Layers} />
          <span className="list-item__text">
            <span className="t-overline c-subtle">Módulo</span>
            <span className="t-label">Módulo 3 · Travel &amp; Problem Solving</span>
          </span>
          <ChevronDown size={20} />
        </div>

        {[
          { w: 2, label: 'Semana 2 · atual' },
          { w: 1, label: 'Semana 1' },
        ].map(({ w, label }) => (
          <section key={w} className="stack g10">
            <SectionHead title={label} aside={`${byWeek(w).length} itens`} />
            {byWeek(w).length === 0 ? (
              <FeedbackState kind="empty" title="Nada nesta categoria" text="Tente outro filtro ou limpe a busca." />
            ) : (
              byWeek(w).map((m) => (
                <ListItem key={m.id} title={m.title} subtitle={m.subtitle} icon={ICONS[m.icon]} type="external" href={m.url} />
              ))
            )}
          </section>
        ))}

        <section className="stack g10">
          <SectionHead title="Semana 3" aside="Em breve" />
          <FeedbackState
            kind="empty"
            title="Nenhum material por aqui ainda"
            text="Quando a professora publicar os materiais desta semana, eles aparecem aqui."
          />
        </section>

        <section className="card card--navy g12">
          <div className="row g12">
            <Tile icon={Link2} bg="var(--color-navy2)" color="var(--color-gold)" />
            <span className="stack g4 grow">
              <span className="t-h3 c-white">Yellowfox Student Portal</span>
              <span className="t-small c-on-dark">Exercícios e conteúdos do seu curso</span>
            </span>
          </div>
          <a className="btn btn--gold-outline" href={externalLinks.yellowfox} target="_blank" rel="noreferrer">
            Abrir portal <ExternalLink size={16} />
          </a>
          <span className="t-caption" style={{ color: 'var(--color-on-dark-muted)' }}>
            Link externo · abre no navegador.
          </span>
        </section>

        <ListItem title="Meu caderno" subtitle="As frases das suas aulas, com revisão" icon={NotebookPen} to="/caderno" />
        <ListItem
          title="Pasta do curso no Google Drive"
          subtitle="Todos os arquivos organizados por módulo"
          icon={Folder}
          type="external"
          href={externalLinks.driveFolder}
        />
      </div>
    </Screen>
  )
}
