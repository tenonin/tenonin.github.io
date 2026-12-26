export type Lang = 'pt' | 'en' | 'ja'
/** Um texto nos três idiomas, sempre nesta ordem. */
export type Text = [pt: string, en: string, ja: string]

export const languages: { id: Lang; label: string; html: string }[] = [
  { id: 'pt', label: 'PT', html: 'pt-BR' },
  { id: 'en', label: 'EN', html: 'en' },
  { id: 'ja', label: '日本語', html: 'ja' },
]

export const isLang = (value: unknown): value is Lang => languages.some(l => l.id === value)

/** Prioridade: pasta do endereço (/en/), ?lang=, última escolha, idioma do navegador, inglês. */
export function pickLanguage(path: string, search: string, saved: string | null, browser: string): Lang {
  const candidates = [path.split('/')[1], new URLSearchParams(search).get('lang'), saved, browser.slice(0, 2)]
  return candidates.find(isLang) ?? 'en'
}

export const translate = (text: Text, lang: Lang) => text[languages.findIndex(l => l.id === lang)]
