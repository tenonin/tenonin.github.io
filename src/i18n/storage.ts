// O navegador pode bloquear o localStorage; nesse caso o site só não lembra o idioma.
const KEY = 'lang'
export function readSaved() {
  try {
    return localStorage.getItem(KEY)
  } catch {
    return null
  }
}
export function save(lang: string) {
  try {
    localStorage.setItem(KEY, lang)
  } catch {
    /* sem armazenamento */
  }
}
