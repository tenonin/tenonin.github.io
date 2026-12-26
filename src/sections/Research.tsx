import { lazy, Suspense, useState } from 'react'
import Compare from '../components/Compare'
import PsnrChart from '../components/PsnrChart'
import RetrainingChart from '../components/RetrainingChart'
import SourcesChart from '../components/SourcesChart'
import { docs, insights, research as r } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'

// O leitor de PDF é pesado, então só é baixado quando alguém abre um documento.
const PdfReader = lazy(() => import('../components/PdfReader'))

export default function Research() {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState<string | null>(null)
  return (
    <section id="tese" className="band"><h2>{t(r.title)}</h2><p className="intro">{t(r.intro)}</p>
      <Compare />
      <h3 className="sub">{t(r.insights)}</h3>
      <div className="insights">{insights.map((x, k) => <div key={k}><h4>{t(x.h)}</h4><p>{t(x.p)}</p></div>)}</div>
      <div className="charts"><RetrainingChart /><SourcesChart /><PsnrChart /></div>
      {docs.map(d => (
        <div className="doc" key={d.id}>
          <div className="doc-head"><div><h3 lang="pt-BR">{d.title}</h3><p className="meta">{t(d.meta)}{lang !== 'pt' && ` · ${t(r.inPt)}`}</p></div>
            <p className="cta"><button className="btn" aria-expanded={open === d.id} onClick={() => setOpen(open === d.id ? null : d.id)}>{t(r.read)}</button><a className="btn ghost" href={d.file} download>{t(r.download)}</a></p></div>
          {open === d.id && <Suspense fallback={<p>{t(r.loading)}</p>}><PdfReader doc={d} /></Suspense>}
        </div>))}
    </section>
  )
}
