import { useEffect, useRef, useState } from 'react'
import { research as r, type Doc } from '../content/research'
import { useLanguage } from '../i18n/LanguageProvider'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import type { PDFDocumentProxy } from 'pdfjs-dist'

/** Com 1,4 e as margens cortadas, o texto ocupa toda a largura de um celular. */
const zooms = [1, 1.4, 2]

export default function PdfReader({ doc, start }: { doc: Doc; start: number }) {
  const { t } = useLanguage()
  const cv = useRef<HTMLCanvasElement>(null),
    box = useRef<HTMLDivElement>(null),
    text = useRef<HTMLDivElement>(null)
  const root = useRef<HTMLDivElement>(null),
    bar = useRef<HTMLDivElement>(null)
  // Quem abre o leitor pelo teclado já cai dentro dele. Ao fechar, o foco segue no botão usado.
  useEffect(() => root.current!.focus(), [])
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [n, setN] = useState(start)
  const [draft, setDraft] = useState<string | null>(null)
  const [w, setW] = useState(0)
  const [zoom, setZoom] = useState(() => (innerWidth < 600 ? 1 : 0))
  const [err, setErr] = useState(false)
  useEffect(() => {
    let off = false
    ;(async () => {
      try {
        const lib = await import('pdfjs-dist')
        lib.GlobalWorkerOptions.workerSrc = workerUrl
        // Baixa só os trechos do arquivo que a página aberta precisa.
        const d = await lib.getDocument({ url: doc.file, disableAutoFetch: true, disableStream: true }).promise
        if (!off) setPdf(d)
      } catch {
        if (!off) setErr(true)
      }
    })()
    return () => {
      off = true
    }
  }, [doc])
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width)))
    ro.observe(box.current!)
    return () => ro.disconnect()
  }, [])
  /** Desenha a página e, por cima, o texto invisível que permite selecionar e ouvir com leitor de tela. */
  useEffect(() => {
    if (!pdf || !w || !cv.current) return
    let task: { cancel(): void; promise: Promise<unknown> } | null = null,
      words: { cancel(): void } | null = null,
      off = false
    pdf
      .getPage(n)
      .then(async p => {
        if (off) return
        const base = p.getViewport({ scale: 1 }),
          css = Math.min(w, 820) * zooms[zoom],
          dpr = Math.min(devicePixelRatio || 1, 2)
        const vp = p.getViewport({ scale: (css / base.width) * dpr }),
          c = cv.current!
        c.width = vp.width
        c.height = vp.height
        c.style.width = css + 'px'
        const view = box.current!
        view.scrollLeft = (view.scrollWidth - view.clientWidth) / 2
        const { TextLayer } = await import('pdfjs-dist'),
          layer = text.current!
        if (off) return
        layer.replaceChildren()
        layer.style.setProperty('--total-scale-factor', String(css / base.width))
        const content = new TextLayer({
          textContentSource: p.streamTextContent(),
          container: layer,
          viewport: p.getViewport({ scale: css / base.width }),
        })
        words = content
        content.render().catch(() => {
          /* cancelado ao trocar de página */
        })
        const job = p.render({ canvas: c, viewport: vp })
        task = job
        job.promise.catch((e: Error) => {
          if (e?.name !== 'RenderingCancelledException') setErr(true)
        })
      })
      .catch(() => setErr(true))
    return () => {
      off = true
      task?.cancel()
      words?.cancel()
    }
  }, [pdf, n, w, zoom])
  const total = pdf?.numPages ?? 0
  const go = (k: number) => {
    setN(Math.min(Math.max(k, 1), total || 1))
    // Quem virou a página lá embaixo começa a próxima pelo alto da folha, logo abaixo da barra.
    const hidden = box.current!.getBoundingClientRect().top - bar.current!.getBoundingClientRect().bottom
    if (hidden < 0) scrollBy({ top: hidden, behavior: 'instant' })
  }
  // O número digitado só vale ao confirmar: assim dá para apagar o campo e escrever outro.
  const commit = () => {
    if (draft) go(Math.round(+draft))
    setDraft(null)
  }
  return (
    <div className="reader" ref={root} tabIndex={-1} role="group" aria-label={doc.title}>
      <div className="reader-bar" ref={bar}>
        <button onClick={() => go(n - 1)} disabled={n <= 1} aria-label={t(r.prev)}>
          ←
        </button>
        <label>
          {t(r.page)}{' '}
          <input
            type="number"
            min={1}
            max={total || 1}
            value={draft ?? n}
            onChange={e => setDraft(e.target.value)}
            onBlur={commit}
            onKeyDown={e => {
              if (e.key === 'Enter') commit()
            }}
          />{' '}
          / {total || '–'}
        </label>
        <button onClick={() => go(n + 1)} disabled={!total || n >= total} aria-label={t(r.next)}>
          →
        </button>
        <select aria-label={t(r.jump)} value="" onChange={e => go(+e.target.value)}>
          <option value="" disabled>
            {t(r.jump)}…
          </option>
          {doc.outline.map(o => (
            <option key={o.page} value={o.page}>
              {t(o.t)}, {o.page}
            </option>
          ))}
        </select>
        <button onClick={() => setZoom(zoom - 1)} disabled={!zoom} aria-label={t(r.zoomOut)}>
          −
        </button>
        <button onClick={() => setZoom(zoom + 1)} disabled={zoom === zooms.length - 1} aria-label={t(r.zoomIn)}>
          +
        </button>
      </div>
      <p className="sr" role="status">
        {total ? `${t(r.page)} ${n} / ${total}` : ''}
      </p>
      <div className="reader-page" ref={box} tabIndex={0} role="region" aria-label={`${t(r.page)} ${n}`}>
        {err ? <p>{t(r.error)}</p> : !pdf && <p>{t(r.loading)}</p>}
        <div className="sheet" hidden={!pdf || err}>
          <canvas ref={cv} aria-hidden="true" />
          <div
            className="textLayer"
            ref={text}
            role="document"
            aria-label={`${t(r.page)} ${n}`}
            lang={n === doc.abstractPage ? 'en' : 'pt-BR'}
          />
        </div>
      </div>
    </div>
  )
}
