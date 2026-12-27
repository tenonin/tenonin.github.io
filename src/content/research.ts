import type { Text } from '../i18n/languages'
import { ui } from './ui'

export const research = {
  insights: ['O que aprendi', 'What I learned', '研究から得た知見'] as Text,
  moreMethod: [
    'Dados, treino e testes estatísticos',
    'Data, training and statistical tests',
    'データ・学習・統計検定',
  ] as Text,
  retrain: [
    'Efeito do retreinamento com imagens de jogos (PSNR, em dB)',
    'Effect of retraining on game images (PSNR, dB)',
    'ゲーム画像による再学習の効果（PSNR、dB）',
  ] as Text,
  retrainNote: [
    'Dados da dissertação, ampliação de 4 vezes. No Throne and Liberty, a ordem dos valores do Real-ESRGAN segue a seção 5.3, porque a Tabela 3 os traz invertidos. Quanto maior, mais próxima do original.',
    'Data from the dissertation, 4x upscaling. For Throne and Liberty, the order of the Real-ESRGAN values follows section 5.3, because Table 3 has them swapped. Higher means closer to the original.',
    '修士論文のデータ、4倍拡大。Throne and LibertyのReal-ESRGANの値は、表3で前後が逆になっているため5.3節に従っています。値が大きいほど元画像に近い。',
  ] as Text,
  dataset: ['Conjunto de imagens', 'Dataset', 'データセット'] as Text,
  before: ['Antes', 'Before', '再学習前'] as Text,
  after: ['Depois', 'After', '再学習後'] as Text,
  chart1: [
    'Imagens usadas no mestrado, por origem',
    'Images used in the master’s, by source',
    '修士研究で使用した画像数（出典別）',
  ] as Text,
  chart1Note: [
    'Só o Throne and Liberty foi capturado para o mestrado. O GameIR é de Zhou et al. (2024), gerado no simulador CARLA, e o Atronach Detector é de eccLykta (GitHub, 2021). Quantidades da dissertação, exceto a do GameIR, que vem da defesa e conta pares de baixa e alta resolução.',
    'Only Throne and Liberty was captured for the master’s. GameIR is by Zhou et al. (2024), generated in the CARLA simulator, and Atronach Detector is by eccLykta (GitHub, 2021). Counts come from the dissertation, except GameIR, which comes from the defense and counts low/high resolution pairs.',
    '修士研究のためにキャプチャしたのはThrone and Libertyのみです。GameIRはZhouら（2024）がCARLAシミュレータで作成、Atronach DetectorはeccLykta（GitHub、2021）によるものです。枚数は論文に基づきます。GameIRのみ審査発表時の数で、低・高解像度のペア数です。',
  ] as Text,
  chart2: [
    'Qualidade após reduzir e ampliar a imagem (PSNR, em dB)',
    'Quality after downscaling and upscaling the image (PSNR, dB)',
    '縮小・拡大後の画質（PSNR、dB）',
  ] as Text,
  chart2Note: [
    'Resultados do TCC, no dataset SRGame. Quanto maior, mais próxima do original.',
    'Bachelor’s thesis results on the SRGame dataset. Higher means closer to the original.',
    '卒業論文でのSRGameデータセットの結果。値が大きいほど元画像に近い。',
  ] as Text,
  methods: [
    ['Bicúbico', 'Bicubic', 'バイキュービック'],
    ['Bicúbico + borrão', 'Bicubic + blur', 'バイキュービック＋ぼかし'],
    ['Bicúbico + sal e pimenta', 'Bicubic + salt and pepper', 'バイキュービック＋ごま塩ノイズ'],
  ] as Text[],
  read: ['Ler no site', 'Read it here', 'サイト内で読む'] as Text,
  download: ['Baixar PDF', 'Download PDF', 'PDFをダウンロード'] as Text,
  page: ['Página', 'Page', 'ページ'] as Text,
  prev: ['Página anterior', 'Previous page', '前のページ'] as Text,
  next: ['Próxima página', 'Next page', '次のページ'] as Text,
  loading: ['Carregando documento…', 'Loading document…', '文書を読み込んでいます…'] as Text,
  error: [
    'Não foi possível abrir o documento aqui. Use o botão de baixar.',
    'The document could not be opened here. Use the download button.',
    'ここでは文書を開けませんでした。ダウンロードをご利用ください。',
  ] as Text,
  close: ['Fechar leitura', 'Close reader', '閉じる'] as Text,
  cite: ['Citar (BibTeX)', 'Cite (BibTeX)', '引用（BibTeX）'] as Text,
  copy: ['Copiar BibTeX', 'Copy BibTeX', 'BibTeXをコピー'] as Text,
  copied: ['Copiado.', 'Copied.', 'コピーしました。'] as Text,
  copyFailed: [
    'Não foi possível copiar. Selecione o texto acima.',
    'Could not copy. Select the text above.',
    'コピーできませんでした。上のテキストを選択してください。',
  ] as Text,
  inPt: [
    'Texto em português.',
    'Text in Portuguese, with an abstract in English.',
    '本文はポルトガル語、英語の要旨付き。',
  ] as Text,
  translation: ['Título:', 'Translated title:', '題名の訳：'] as Text,
  readAbstract: ['Ler o resumo em inglês', 'Read the English abstract', '英語の要旨を読む'] as Text,
  openPdf: ['Abrir o PDF', 'Open the PDF', 'PDFを開く'] as Text,
  zoomIn: ['Aumentar', 'Zoom in', '拡大'] as Text,
  zoomOut: ['Diminuir', 'Zoom out', '縮小'] as Text,
  jump: ['Ir para', 'Go to', '移動先'] as Text,
  sources: ['Fontes:', 'Sources:', '出典：'] as Text,
}
export const insights: { h: Text; p: Text }[] = [
  {
    h: ['Treinar com imagens de jogos compensa', 'Training on game images pays off', 'ゲーム画像での学習は効果がある'],
    p: [
      'Depois do retreinamento, o HAT teve a maior média de PSNR nos três conjuntos. No Throne and Liberty, a diferença para o Real-ESRGAN não foi estatisticamente significativa (p = 0,90).',
      'After retraining, HAT had the highest mean PSNR on all three sets. On Throne and Liberty, the difference from Real-ESRGAN was not statistically significant (p = 0.90).',
      '再学習後のHATは、3つのデータセットすべてで平均PSNRが最も高くなりました。ただしThrone and Libertyでは、Real-ESRGANとの差は統計的に有意ではありません（p = 0.90）。',
    ],
  },
  {
    h: ['A geometria da cena parece ajudar', 'Scene geometry seems to help', 'シーンの幾何情報が役立つ可能性'],
    p: [
      'Os maiores ganhos vieram do GameIR, o único conjunto com mapas de profundidade e segmentação (G-buffers). Isso sugere que vale aproveitar dados que o jogo já calcula. Ele também é o maior conjunto e o único com pares reais de baixa e alta resolução, então o efeito dos mapas não está isolado.',
      'The largest gains came from GameIR, the only set with depth and segmentation maps (G-buffers). This suggests it is worth using data the game already computes. It is also the largest set and the only one with real low/high resolution pairs, so the effect of the maps is not isolated.',
      '最も大きく向上したのは、深度・セグメンテーションマップ（Gバッファ）を含む唯一のデータセットGameIRでした。ゲームが既に計算している情報を活用する価値がありそうです。ただし、GameIRは最大のデータセットで、実際の低・高解像度ペアを持つ唯一のものでもあるため、マップだけの効果とは言い切れません。',
    ],
  },
  {
    h: ['O próximo limite é o equilíbrio dos dados', 'The next limit is data balance', '次の課題はデータの偏り'],
    p: [
      'A maior parte das imagens vem do GameIR. Mais jogos, outras engines e quadros em sequência são os próximos passos naturais.',
      'Most images come from GameIR. More games, other engines and frame sequences are the natural next steps.',
      '画像の大半はGameIR由来です。対象ゲームやエンジンを増やし、連続フレームを扱うことが次のステップです。',
    ],
  },
]

/** Seções e páginas do PDF, para o índice do leitor. */
export type Outline = { t: Text; page: number }[]
export type Doc = {
  id: string
  file: string
  size: string
  title: string
  translated: Text
  abstractPage: number
  outline: Outline
  kind: Text
  byline: Text
  /** `more` fica recolhido. */
  summary: { h: Text; p: Text; more?: Text }[]
  bibtex: string
}
const abstract: Text = ['Resumo', 'Abstract (Portuguese)', '要旨（ポルトガル語）']
const english: Text = ['Resumo em inglês', 'Abstract (English)', '要旨（英語）']
const intro: Text = ['Introdução', 'Introduction', '序論']
const theory: Text = ['Fundamentação teórica', 'Background', '理論的背景']
const review: Text = ['Revisão bibliográfica', 'Literature review', '先行研究']
const results: Text = ['Resultados', 'Results', '結果']
const conclusion: Text = ['Conclusão', 'Conclusion', '結論']
const references: Text = ['Referências', 'References', '参考文献']
const finding: Text = ['Resultado', 'Finding', '結果']
export const docs: Doc[] = [
  {
    id: 'mestrado',
    file: '/docs/dissertacao-mestrado.pdf',
    size: '18 MB',
    title:
      'Super-resolução de imagens em jogos digitais baseados em deep learning: construção de dataset e análise comparativa de modelos',
    translated: [
      'Super-resolução de imagens em jogos digitais baseados em deep learning: construção de dataset e análise comparativa de modelos',
      'Deep learning super-resolution for digital games: dataset construction and comparative analysis of models',
      '深層学習によるデジタルゲーム画像の超解像：データセット構築とモデルの比較分析',
    ],
    abstractPage: 6,
    outline: [
      { t: abstract, page: 5 },
      { t: english, page: 6 },
      { t: intro, page: 14 },
      { t: theory, page: 21 },
      { t: review, page: 36 },
      { t: ui.method, page: 44 },
      { t: results, page: 52 },
      { t: conclusion, page: 71 },
      { t: references, page: 73 },
    ],
    kind: ['Dissertação de mestrado', 'Master’s dissertation', '修士論文'],
    byline: [
      'Lucas Andrade Tenório. Orientação de Beatriz Leandro Bonafini. Mestrado Profissional em Engenharia de Software, CESAR School, Recife, 2026. Defendida em 10 de novembro de 2025.',
      'Lucas Andrade Tenório. Supervised by Beatriz Leandro Bonafini. Professional Master’s in Software Engineering, CESAR School, Recife, 2026. Defended on 10 November 2025.',
      'Lucas Andrade Tenório著、指導教員Beatriz Leandro Bonafini。CESAR School ソフトウェア工学専門職修士課程、レシフェ、2026年。2025年11月10日審査。',
    ],
    summary: [
      {
        h: ui.asks,
        p: [
          'Empresas como NVIDIA e AMD não divulgam as redes nem os dados que usam. O que muda quando modelos públicos são retreinados com imagens de jogos?',
          'Companies such as NVIDIA and AMD do not disclose their networks or data. What changes when public models are retrained on game images?',
          'NVIDIAやAMDなどの企業は、ネットワークも学習データも公開していません。公開モデルをゲーム画像で再学習させると何が変わるのか。',
        ],
      },
      {
        h: ui.method,
        p: [
          'Real-ESRGAN e HAT, antes e depois do retreinamento, em três conjuntos de imagens: Skyrim, Throne and Liberty e GameIR. Os modelos ampliam cada quadro em 4x.',
          'Real-ESRGAN and HAT, before and after retraining, on three image sets: Skyrim, Throne and Liberty and GameIR. The models upscale each frame by 4x.',
          'Real-ESRGANとHATを再学習の前後で比較。対象はSkyrim、Throne and Liberty、GameIRの3つの画像セットで、各フレームを4倍に拡大します。',
        ],
        more: [
          'No Skyrim e no Throne and Liberty, a versão reduzida foi gerada com interpolação bicúbica. O treino usou uma GPU NVIDIA A100. As diferenças entre os modelos foram testadas com t de Student ou Mann-Whitney, conforme o teste de normalidade de Shapiro-Wilk.',
          'For Skyrim and Throne and Liberty, the low-resolution version was generated with bicubic interpolation. Training used an NVIDIA A100 GPU. Differences between the models were tested with Student’s t-test or Mann-Whitney, depending on the Shapiro-Wilk normality test.',
          'SkyrimとThrone and Libertyの低解像度版はバイキュービック補間で生成しました。学習にはNVIDIA A100を使用。モデル間の差は、シャピロ・ウィルク検定で正規性を確認したうえで、t検定またはマン・ホイットニー検定で検証しました。',
        ],
      },
      {
        h: finding,
        p: [
          'O retreinamento aumentou o PSNR dos dois modelos nos três conjuntos. O maior ganho foi do HAT no GameIR: de 37,3 para 42,1 dB.',
          'Retraining raised the PSNR of both models on all three sets. The largest gain was HAT on GameIR, from 37.3 to 42.1 dB.',
          '再学習により、3つのセットすべてで両モデルのPSNRが向上。最大の伸びはGameIRでのHATで、37.3 dBから42.1 dBになりました。',
        ],
      },
    ],
    bibtex: `@mastersthesis{tenorio2026superresolucao,
  author  = {Ten{\\'o}rio, Lucas Andrade},
  title   = {Super-resolu{\\c c}{\\~a}o de imagens em jogos digitais baseados em deep learning: constru{\\c c}{\\~a}o de dataset e an{\\'a}lise comparativa de modelos},
  school  = {CESAR School},
  address = {Recife, Brasil},
  year    = {2026},
  type    = {Disserta{\\c c}{\\~a}o (Mestrado Profissional em Engenharia de Software)},
  note    = {Orientadora: Beatriz Leandro Bonafini. Defendida em 10 de novembro de 2025}
}`,
  },
  {
    id: 'tcc',
    file: '/docs/tcc-srgame-2022.pdf',
    size: '2 MB',
    title: 'SRGame: dataset de super-resolução de imagens para jogos',
    translated: [
      'SRGame: dataset de super-resolução de imagens para jogos',
      'SRGame: super-resolution image dataset for games',
      'SRGame：ゲーム向け超解像画像データセット',
    ],
    abstractPage: 15,
    outline: [
      { t: abstract, page: 13 },
      { t: english, page: 15 },
      { t: intro, page: 25 },
      { t: theory, page: 29 },
      { t: ui.method, page: 33 },
      { t: results, page: 39 },
      { t: conclusion, page: 43 },
      { t: references, page: 45 },
    ],
    kind: ['Trabalho de conclusão de curso', 'Bachelor’s thesis', '卒業論文'],
    byline: [
      'Lucas Andrade Tenório. Orientação de Eldrey Seolin Galindo. Graduação em Ciência da Computação, CESAR School, Recife, 2022.',
      'Lucas Andrade Tenório. Supervised by Eldrey Seolin Galindo. B.Sc. in Computer Science, CESAR School, Recife, 2022.',
      'Lucas Andrade Tenório著、指導教員Eldrey Seolin Galindo。CESAR School コンピュータサイエンス学士課程、レシフェ、2022年。',
    ],
    summary: [
      {
        h: ui.method,
        p: [
          'Um dataset com 2.441 imagens de 9 jogos: 2.259 do Atronach Detector, base pública de Skyrim (eccLykta), e 182 enviadas por voluntários. Elas foram reduzidas a três tamanhos, com e sem degradação.',
          'A dataset of 2,441 images from 9 games: 2,259 from Atronach Detector, a public Skyrim dataset (eccLykta), and 182 sent by volunteers. They were downscaled to three sizes, with and without degradation.',
          '9本のゲームの画像2,441枚。2,259枚は公開データセットAtronach Detector（Skyrim、eccLykta）、182枚は有志の提供によるものです。これらを3段階に縮小し、劣化あり・なしで構成したデータセット。',
        ],
      },
      {
        h: finding,
        p: [
          'Ruído pesa mais que resolução: reduzir a 1/2 com sal e pimenta (23,0 dB) foi pior que reduzir a 1/4 sem ruído (28,9 dB).',
          'Noise hurts more than resolution: downscaling to 1/2 with salt-and-pepper noise (23.0 dB) was worse than downscaling to 1/4 without noise (28.9 dB).',
          '解像度よりノイズの影響が大きい結果に。ごま塩ノイズ付きの1/2縮小（23.0 dB）は、ノイズなしの1/4縮小（28.9 dB）を下回りました。',
        ],
      },
    ],
    bibtex: `@mastersthesis{tenorio2022srgame,
  author  = {Ten{\\'o}rio, Lucas Andrade},
  title   = {{SRGame}: dataset de super-resolu{\\c c}{\\~a}o de imagens para jogos},
  school  = {CESAR School},
  address = {Recife, Brasil},
  month   = nov,
  year    = {2022},
  type    = {Trabalho de Conclus{\\~a}o de Curso},
  note    = {Orientador: Eldrey Seolin Galindo. Gradua{\\c c}{\\~a}o em Ci{\\^e}ncia da Computa{\\c c}{\\~a}o}
}`,
  },
]

export const imageSources = [
  { name: 'GameIR', count: 19200 },
  { name: 'Skyrim (Atronach Detector)', count: 2400 },
  { name: 'Throne and Liberty', count: 1000 },
]
export const sourceLinks = [
  { name: 'GameIR (Zhou et al., 2024)', url: 'https://arxiv.org/abs/2408.16866' },
  { name: 'Atronach Detector (eccLykta, 2021)', url: 'https://github.com/tesselwait/Atronach_Classifier' },
]
/** PSNR em dB; uma linha por método de `research.methods`, uma coluna por escala. */
export const scales = ['1/2', '1/3', '1/4']
export const psnr = [
  [34.96, 31.11, 28.89],
  [29.73, 28.16, 26.98],
  [23.0, 19.72, 16.96],
]

/** PSNR em dB antes e depois do retreinamento (Tabela 3 da dissertação; em Throne and Liberty, Real-ESRGAN segue a seção 5.3). */
export const retraining = [
  {
    dataset: 'GameIR',
    models: [
      { name: 'HAT', before: 37.3, after: 42.08 },
      { name: 'Real-ESRGAN', before: 35.85, after: 37.83 },
    ],
  },
  {
    dataset: 'Skyrim (Atronach Detector)',
    models: [
      { name: 'HAT', before: 30.97, after: 33.33 },
      { name: 'Real-ESRGAN', before: 29.37, after: 31.17 },
    ],
  },
  {
    dataset: 'Throne and Liberty',
    models: [
      { name: 'HAT', before: 28.82, after: 29.2 },
      { name: 'Real-ESRGAN', before: 28.48, after: 28.9 },
    ],
  },
]
