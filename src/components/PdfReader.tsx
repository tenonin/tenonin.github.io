import { useEffect, useRef, useState } from 'react'
import { research as r, type Doc } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import type { PDFDocumentProxy } from 'pdfjs-dist'

export default function PdfReader({ doc }: { doc: Doc }) {
  const { t } = useLanguage()
  const cv = useRef<HTMLCanvasElement>(null), box = useRef<HTMLDivElement>(null)
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [n, setN] = useState(1)
  const [draft, setDraft] = useState<string | null>(null)
  const [w, setW] = useState(0)
  const [err, setErr] = useState(false)
  useEffect(() => {
    let off = false
    ;(async () => {
      try {
        const lib = await import('pdfjs-dist')
        lib.GlobalWorkerOptions.workerSrc = workerUrl
        const d = await lib.getDocument({ url: new URL(doc.file, document.baseURI).href }).promise
        if (!off) setPdf(d)
      } catch { if (!off) setErr(true) }
    })()
    return () => { off = true }
  }, [doc])
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width))); ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])
  useEffect(() => {
    if (!pdf || !w || !cv.current) return
    let task: { cancel(): void; promise: Promise<unknown> } | null = null, off = false
    pdf.getPage(n).then(p => {
      if (off) return
      const base = p.getViewport({ scale: 1 }), css = Math.min(w, 820), dpr = Math.min(devicePixelRatio || 1, 2)
      const vp = p.getViewport({ scale: (css / base.width) * dpr }), c = cv.current!
      c.width = vp.width; c.height = vp.height; c.style.width = css + 'px'
      const job = p.render({ canvas: c, viewport: vp }); task = job
      job.promise.catch((e: Error) => { if (e?.name !== 'RenderingCancelledException') setErr(true) })
    }).catch(() => setErr(true))
    return () => { off = true; task?.cancel() }
  }, [pdf, n, w])
  const total = pdf?.numPages ?? 0
  const go = (k: number) => setN(Math.min(Math.max(k, 1), total || 1))
  // O número digitado só vale ao confirmar: assim dá para apagar o campo e escrever outro.
  const commit = () => { if (draft) go(Math.round(+draft)); setDraft(null) }
  return (
    <div className="reader">
      <div className="reader-bar">
        <button onClick={() => go(n - 1)} disabled={n <= 1} aria-label={t(r.prev)}>←</button>
        <label>{t(r.page)} <input type="number" min={1} max={total || 1} value={draft ?? n} onChange={e => setDraft(e.target.value)} onBlur={commit} onKeyDown={e => { if (e.key === 'Enter') commit() }} /> / {total || '–'}</label>
        <button onClick={() => go(n + 1)} disabled={!total || n >= total} aria-label={t(r.next)}>→</button>
      </div>
      <div className="reader-page" ref={box}>
        {err ? <p>{t(r.error)}</p> : !pdf && <p>{t(r.loading)}</p>}
        <canvas ref={cv} role="img" aria-label={`${doc.title}, ${t(r.page)} ${n}`} hidden={!pdf || err} />
      </div>
    </div>
  )
}
