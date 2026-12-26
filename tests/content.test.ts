import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import * as bench from '../src/content/bench'
import * as experience from '../src/content/experience'
import * as profile from '../src/content/profile'
import * as projects from '../src/content/projects'
import * as research from '../src/content/research'
import * as ui from '../src/content/ui'

const all = { bench, experience, profile, projects, research, ui }

function walk(value: unknown, visit: (key: string, value: unknown) => void, key = '') {
  visit(key, value)
  if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) walk(v, visit, k)
}

describe('conteúdo', () => {
  it('não tem tradução vazia', () => {
    const empty: string[] = []
    walk(all, (key, v) => {
      if (typeof v === 'string' && !v.trim()) empty.push(key)
    })
    expect(empty).toEqual([])
  })
  it('só usa links https', () => {
    const bad: unknown[] = []
    walk(all, (key, v) => {
      if (key === 'url' && !String(v).startsWith('https://')) bad.push(v)
    })
    expect(bad).toEqual([])
  })
  it('tem todos os vídeos, capas, imagens e documentos citados', () => {
    const files = [
      ...projects.projects.flatMap(p => (p.video ? [`/media/${p.video}.mp4`, `/media/${p.video}.webp`] : [])),
      ...research.docs.map(d => d.file),
      ...bench.frames.map(f => f.src),
      ...bench.outputs.datasets.flatMap(d =>
        ['mapa', ...bench.outputs.models.map(m => m.id)].map(m => bench.outputFile(d.id, m)),
      ),
    ]
    expect(files.filter(f => !existsSync(`public${f}`))).toEqual([])
  })
  it('tem um valor de PSNR para cada método e escala', () => {
    expect(research.psnr).toHaveLength(research.research.methods.length)
    for (const row of research.psnr) expect(row).toHaveLength(research.scales.length)
  })
})
