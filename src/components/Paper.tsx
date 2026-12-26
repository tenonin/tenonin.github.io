import { lazy, Suspense, useState, type ReactNode } from 'react'
import { research as r, type Doc } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'
import Citation from './Citation'

// O leitor de PDF é pesado, então só é baixado quando alguém abre um documento.
const PdfReader = lazy(() => import('./PdfReader'))

/** Trabalho acadêmico: dados para citação, resumo, leitura e o que vier como complemento. */
export default function Paper({ doc, children }: { doc: Doc; children?: ReactNode }) {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState(false)
  return (
    <article className="paper" id={doc.id}>
      <p className="kind">{t(doc.kind)}</p>
      <h3 lang="pt-BR">{doc.title}</h3>
      <p className="byline">{t(doc.byline)}{lang !== 'pt' && ` ${t(r.inPt)}`}</p>
      <dl className="summary">{doc.summary.map(s => <div key={s.h[0]}><dt>{t(s.h)}</dt><dd>{t(s.p)}</dd></div>)}</dl>
      <p className="cta"><button className="btn" aria-expanded={open} onClick={() => setOpen(!open)}>{t(open ? r.close : r.read)}</button><a className="btn ghost" href={doc.file} download>{t(r.download)} ({doc.size})</a></p>
      <Citation bibtex={doc.bibtex} />
      {open && <Suspense fallback={<p>{t(r.loading)}</p>}><PdfReader doc={doc} /></Suspense>}
      {children}
    </article>
  )
}
