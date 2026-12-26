import type { Text } from '../i18n/languages'

export const research = {
  title: ['Super-resolução para jogos digitais', 'Super-resolution for video games', 'デジタルゲームのための超解像'] as Text,
  intro: ['Minha dissertação de mestrado, orientada por Beatriz Bonafini na CESAR School e defendida em 10 de novembro de 2025, continua o que comecei no TCC. A pergunta é a mesma: como dar a pesquisadores dados e modelos abertos para uma técnica que a indústria mantém em segredo?', 'My master’s dissertation, supervised by Beatriz Bonafini at CESAR School and defended on 10 November 2025, continues what I started in my bachelor’s thesis. The question is the same: how can researchers get open data and models for a technique the industry keeps secret?', 'CESAR SchoolでBeatriz Bonafini先生の指導を受け、2025年11月10日に審査を受けた修士論文は、卒業論文の研究を発展させたものです。問いは一貫しています。業界が非公開にしている技術について、研究者が使えるデータとモデルをどう提供するか。'] as Text,
  compare: ['Arraste para comparar', 'Drag to compare', 'ドラッグして比較'] as Text,
  compareText: ['À esquerda, o quadro reduzido 4 vezes, para 480×270, que é o que o modelo recebe. À direita, o original em 1920×1080, que ele tenta reconstruir.', 'On the left, the frame reduced 4 times to 480×270, which is what the model receives. On the right, the 1920×1080 original it tries to rebuild.', '左はモデルに入力される480×270（1/4）の画像、右は復元の目標となる1920×1080の元画像です。'] as Text,
  insights: ['O que aprendi', 'What I learned', '研究から得た知見'] as Text,
  retrain: ['Efeito do re-treinamento com imagens de jogos (PSNR, em dB)', 'Effect of retraining on game images (PSNR, dB)', 'ゲーム画像による再学習の効果（PSNR、dB）'] as Text,
  retrainNote: ['Dados da dissertação, ampliação de 4 vezes. No Throne and Liberty, a ordem dos valores do Real-ESRGAN segue a seção 5.3, porque a Tabela 3 os traz invertidos. Quanto maior, mais próxima do original.', 'Data from the dissertation, 4x upscaling. For Throne and Liberty, the order of the Real-ESRGAN values follows section 5.3, because Table 3 has them swapped. Higher means closer to the original.', '修士論文のデータ、4倍拡大。Throne and LibertyのReal-ESRGANの値は、表3で前後が逆になっているため5.3節に従っています。値が大きいほど元画像に近い。'] as Text,
  before: ['Antes', 'Before', '再学習前'] as Text,
  after: ['Depois', 'After', '再学習後'] as Text,
  chart1: ['Imagens usadas no mestrado, por origem', 'Images used in the master’s, by source', '修士研究で使用した画像数（出典別）'] as Text,
  chart1Note: ['Quantidades apresentadas na defesa. No GameIR, são pares de baixa e alta resolução.', 'Counts presented at the defense. For GameIR, these are low/high resolution pairs.', '審査発表時の枚数。GameIRは低・高解像度のペア数。'] as Text,
  chart2: ['Qualidade após reduzir e ampliar a imagem (PSNR, em dB)', 'Quality after shrinking and enlarging the image (PSNR, dB)', '縮小・拡大後の画質（PSNR、dB）'] as Text,
  chart2Note: ['Resultados do TCC, no dataset SRGame. Quanto maior, mais próxima do original.', 'Bachelor’s thesis results on the SRGame dataset. Higher means closer to the original.', '卒業論文でのSRGameデータセットの結果。値が大きいほど元画像に近い。'] as Text,
  methods: [['Bicúbico', 'Bicubic', 'バイキュービック'], ['Bicúbico + borrão', 'Bicubic + blur', 'バイキュービック＋ぼかし'], ['Bicúbico + sal e pimenta', 'Bicubic + salt and pepper', 'バイキュービック＋ごま塩ノイズ']] as Text[],
  read: ['Ler no site', 'Read it here', 'サイト内で読む'] as Text,
  download: ['Baixar PDF', 'Download PDF', 'PDFをダウンロード'] as Text,
  page: ['Página', 'Page', 'ページ'] as Text, prev: ['Página anterior', 'Previous page', '前のページ'] as Text, next: ['Próxima página', 'Next page', '次のページ'] as Text,
  loading: ['Carregando documento…', 'Loading document…', '文書を読み込んでいます…'] as Text,
  error: ['Não foi possível abrir o documento aqui. Use o botão de baixar.', 'The document could not be opened here. Use the download button.', 'ここでは文書を開けませんでした。ダウンロードをご利用ください。'] as Text,
  inPt: ['Texto em português', 'Text in Portuguese', '本文はポルトガル語'] as Text,
}
export const insights: { h: Text; p: Text }[] = [
  { h: ['Treinar com imagens de jogos compensa', 'Training on game images pays off', 'ゲーム画像での学習は効果がある'], p: ['Re-treinado, o HAT passou de 37,3 para 42,1 dB no GameIR e superou o Real-ESRGAN nos três conjuntos de imagens.', 'After retraining, HAT went from 37.3 to 42.1 dB on GameIR and beat Real-ESRGAN on all three image sets.', '再学習により、HATはGameIRで37.3 dBから42.1 dBに向上。3つのデータセットすべてでReal-ESRGANを上回りました。'] },
  { h: ['A geometria da cena parece ajudar', 'Scene geometry seems to help', 'シーンの幾何情報が役立つ可能性'], p: ['Os maiores ganhos vieram do GameIR, o único conjunto com mapas de profundidade e segmentação (G-buffers). Isso sugere que vale aproveitar dados que o jogo já calcula.', 'The largest gains came from GameIR, the only set with depth and segmentation maps (G-buffers). This suggests it is worth using data the game already computes.', '最も大きく向上したのは、深度・セグメンテーションマップ（Gバッファ）を含む唯一のデータセットGameIRでした。ゲームが既に計算している情報を活用する価値がありそうです。'] },
  { h: ['Ruído pesa mais que resolução', 'Noise hurts more than resolution', '解像度よりノイズの影響が大きい'], p: ['No TCC, reduzir 2 vezes com ruído sal e pimenta (23,0 dB) deu resultado pior que reduzir 4 vezes sem ruído (28,9 dB).', 'In my bachelor’s thesis, shrinking 2 times with salt-and-pepper noise (23.0 dB) scored worse than shrinking 4 times without noise (28.9 dB).', '卒業論文では、ごま塩ノイズを加えた1/2縮小（23.0 dB）は、ノイズなしの1/4縮小（28.9 dB）より悪い結果でした。'] },
  { h: ['O próximo limite é o equilíbrio dos dados', 'The next limit is data balance', '次の課題はデータの偏り'], p: ['A maior parte das imagens vem do GameIR. Mais jogos, outras engines e quadros em sequência são os próximos passos naturais.', 'Most images come from GameIR. More games, other engines and frame sequences are the natural next steps.', '画像の大半はGameIR由来です。対象ゲームやエンジンを増やし、連続フレームを扱うことが次のステップです。'] },
]

export type Doc = { id: string; file: string; title: string; meta: Text }
export const docs: Doc[] = [
  { id: 'mestrado', file: 'docs/dissertacao-mestrado.pdf', title: 'Super-resolução de imagens em jogos digitais baseados em deep learning: construção de dataset e análise comparativa de modelos', meta: ['Dissertação de mestrado, Engenharia de Software, defendida em 2025 (PDF, 18 MB)', 'Master’s dissertation, Software Engineering, defended in 2025 (PDF, 18 MB)', '修士論文（ソフトウェア工学）、2025年審査（PDF、18 MB）'] },
  { id: 'tcc', file: 'docs/tcc-srgame-2022.pdf', title: 'SRGame: dataset de super-resolução de imagens para jogos', meta: ['TCC, Ciência da Computação, 2022', 'Bachelor’s thesis, Computer Science, 2022', '卒業論文（コンピュータサイエンス）、2022年'] },
]

export const imageSources = [
  { name: 'GameIR', count: 19200 },
  { name: 'Skyrim (Atronach Detector)', count: 2800 },
  { name: 'Throne and Liberty', count: 1000 },
]
/** PSNR em dB; uma linha por método de `research.methods`, uma coluna por escala. */
export const scales = ['1/2', '1/3', '1/4']
export const psnr = [[34.96, 31.11, 28.89], [29.73, 28.16, 26.98], [23.0, 19.72, 16.96]]

/** PSNR em dB antes e depois do re-treinamento (Tabela 3 da dissertação; em Throne and Liberty, Real-ESRGAN segue a seção 5.3). */
export const retraining = [
  { dataset: 'GameIR', models: [{ name: 'HAT', before: 37.30, after: 42.08 }, { name: 'Real-ESRGAN', before: 35.85, after: 37.83 }] },
  { dataset: 'Skyrim (Atronach Detector)', models: [{ name: 'HAT', before: 30.97, after: 33.33 }, { name: 'Real-ESRGAN', before: 29.37, after: 31.17 }] },
  { dataset: 'Throne and Liberty', models: [{ name: 'HAT', before: 28.82, after: 29.20 }, { name: 'Real-ESRGAN', before: 28.48, after: 28.90 }] },
]
