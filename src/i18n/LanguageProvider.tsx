import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { languages, pickLanguage, translate, type Lang, type Text } from './languages'
import { readSaved, save } from './storage'

type Value = { lang: Lang; locale: string; setLang: (lang: Lang) => void; t: (text: Text) => string }
const Context = createContext<Value | null>(null)

export function LanguageProvider({ title, description, children }: { title: (t: Value['t']) => string; description: Text; children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => pickLanguage(location.search, readSaved(), navigator.language))
  const value = useMemo<Value>(() => ({
    lang, setLang,
    locale: languages.find(l => l.id === lang)!.html,
    t: text => translate(text, lang),
  }), [lang])

  useEffect(() => {
    document.documentElement.lang = value.locale
    document.title = title(value.t)
    document.querySelector('meta[name=description]')?.setAttribute('content', value.t(description))
    save(lang)
    const url = new URL(location.href)
    url.searchParams.set('lang', lang)
    history.replaceState(null, '', url)
  }, [value])

  return <Context value={value}>{children}</Context>
}

export function useLanguage() {
  const value = useContext(Context)
  if (!value) throw new Error('useLanguage precisa estar dentro de LanguageProvider')
  return value
}
