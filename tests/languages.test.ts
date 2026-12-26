import { describe, expect, it } from 'vitest'
import { pickLanguage, translate } from '../src/i18n/languages'

describe('escolha do idioma', () => {
  it('dá prioridade ao endereço, depois à escolha salva, depois ao navegador', () => {
    expect(pickLanguage('/', '?lang=ja', 'pt', 'en-US')).toBe('ja')
    expect(pickLanguage('/', '', 'pt', 'en-US')).toBe('pt')
    expect(pickLanguage('/', '', null, 'pt-BR')).toBe('pt')
  })
  it('a pasta do endereço vale mais que tudo', () => {
    expect(pickLanguage('/ja/', '?lang=en', 'pt', 'pt-BR')).toBe('ja')
  })
  it('ignora valores inválidos e usa inglês como padrão', () => {
    expect(pickLanguage('/', '?lang=<script>', 'xx', 'fr-FR')).toBe('en')
  })
  it('devolve o texto do idioma pedido', () => {
    expect(translate(['um', 'one', '一'], 'ja')).toBe('一')
  })
})
