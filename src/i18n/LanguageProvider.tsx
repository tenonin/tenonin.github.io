import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { languages, pickLanguage, translate, type Lang, type Text } from './languages'
import { readSaved, save } from './storage'

type Value = { lang: Lang; locale: string; setLang: (lang: Lang) => void; t: (text: Text) => string }
const Context = createContext<Value | null>(null)

export function LanguageProvider({
  initial,
  title,
  description,
  children,
}: {
  initial?: Lang
  title: (t: Value['t']) => string
  description: Text
  children: ReactNode
}) {
  const [lang, setLang] = useState<Lang>(
    () => initial ?? pickLanguage(location.pathname, location.search, readSaved(), navigator.language),
  )
  const value = useMemo<Value>(
    () => ({
      lang,
      setLang,
      locale: languages.find(l => l.id === lang)!.html,
      t: text => translate(text, lang),
    }),
    [lang],
  )

  useEffect(() => {
    document.documentElement.lang = value.locale
    document.title = title(value.t)
    document.querySelector('meta[name=description]')?.setAttribute('content', value.t(description))
    save(lang)
    history.replaceState(null, '', `/${lang}/${location.hash}`)
  }, [value])

  // O botão Voltar pode levar a um endereço de outro idioma.
  useEffect(() => {
    const restore = () => setLang(pickLanguage(location.pathname, '', null, navigator.language))
    addEventListener('popstate', restore)
    return () => removeEventListener('popstate', restore)
  }, [])

  return <Context value={value}>{children}</Context>
}

export function useLanguage() {
  const value = useContext(Context)
  if (!value) throw new Error('useLanguage precisa estar dentro de LanguageProvider')
  return value
}
