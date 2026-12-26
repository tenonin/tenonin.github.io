import type { Text } from '../i18n/languages'
import type { Box } from '../vision/image'

export type Frame = { id: string; name: string; src: string; restore: Box; detect?: Box }
/** Quadros do dataset SRGame (TCC), recortados em 1360 por 765 pixels. Só os que têm algo que se repete servem para detectar. */
export const frameSize = { width: 1360, height: 765 }
export const frames: Frame[] = [
  { id: 'skyrim', name: 'Skyrim', src: '/figures/skyrim.webp', restore: { x: 580, y: 200, size: 160 } },
  {
    id: 'dead-cells',
    name: 'Dead Cells',
    src: '/figures/dead-cells.webp',
    restore: { x: 136, y: 520, size: 160 },
    detect: { x: 28, y: 624, size: 48 },
  },
]

export const bench = {
  title: ['Bancada de visão computacional', 'Computer vision bench', 'コンピュータビジョンの実験台'] as Text,
  mode: ['Experimento', 'Experiment', '実験'] as Text,
  restore: ['Reconstruir', 'Reconstruct', '復元'] as Text,
  detect: ['Detectar', 'Detect', '検出'] as Text,
  frame: ['Quadro', 'Frame', 'フレーム'] as Text,
  box: ['Área selecionada', 'Selected area', '選択範囲'] as Text,
  boxHelp: [
    'Use as setas para mover a área. Com Shift, ela anda mais.',
    'Use the arrow keys to move the area. Hold Shift for bigger steps.',
    '矢印キーで範囲を移動します。Shiftを押すと大きく動きます。',
  ] as Text,
  size: ['Tamanho da área', 'Area size', '範囲の大きさ'] as Text,
  restoreHelp: [
    'Arraste o quadrado amarelo ou toque na imagem. A área é reduzida 4 vezes e ampliada de volta, aqui no seu navegador.',
    'Drag the yellow square or tap the image. The area is reduced 4 times and enlarged back, right here in your browser.',
    '黄色い枠をドラッグするか、画像をタップしてください。選んだ範囲を1/4に縮小し、ブラウザ上で元の大きさに拡大します。',
  ] as Text,
  original: ['Original', 'Original', '元画像'] as Text,
  error: ['Mapa de erro', 'Error map', '誤差マップ'] as Text,
  errorNote: [
    'Preto: igual ao original. Amarelo: erro de 64 níveis ou mais, em 255.',
    'Black: same as the original. Yellow: off by 64 levels or more, out of 255.',
    '黒は元画像と同じ、黄は255段階中64以上の誤差。',
  ] as Text,
  method: ['Método', 'Method', '手法'] as Text,
  methods: {
    nearest: ['Vizinho mais próximo', 'Nearest neighbour', '最近傍'],
    bilinear: ['Bilinear', 'Bilinear', 'バイリニア'],
    bicubic: ['Bicúbico', 'Bicubic', 'バイキュービック'],
    sharp: ['Bicúbico + nitidez', 'Bicubic + sharpening', 'バイキュービック＋鮮鋭化'],
  } as Record<Method, Text>,
  psnr: ['PSNR nesta área', 'PSNR in this area', 'この範囲のPSNR'] as Text,
  restoreCaption: [
    'São métodos clássicos, sem rede neural: a linha de base que um modelo de super-resolução precisa vencer. PSNR mais alto significa mais próximo do original. A redução usa bicúbico sem filtro anti-aliasing, como no OpenCV, e por isso o bilinear às vezes pontua mais. Quadros do SRGame: o de Skyrim vem do Atronach Detector (eccLykta) e o de Dead Cells, de voluntários.',
    'These are classic methods with no neural network: the baseline a super-resolution model has to beat. Higher PSNR means closer to the original. The reduction uses bicubic without an anti-aliasing filter, as OpenCV does, so bilinear sometimes scores higher. Frames from SRGame: Skyrim comes from Atronach Detector (eccLykta) and Dead Cells from volunteers.',
    'ニューラルネットワークを使わない古典的な手法で、超解像モデルが超えるべき基準です。PSNRが高いほど元画像に近くなります。縮小にはOpenCVと同じくアンチエイリアスなしのバイキュービックを使うため、バイリニアの値が上回ることもあります。画像はSRGameより。SkyrimはAtronach Detector（eccLykta）、Dead Cellsは有志の提供によるものです。',
  ] as Text,
  detectHelp: [
    'Coloque o quadrado sobre algo que se repete. A busca procura regiões parecidas no quadro inteiro.',
    'Place the square over something that repeats. The search looks for similar regions across the whole frame.',
    '画像内で繰り返し現れるものに枠を合わせてください。フレーム全体から似た領域を探します。',
  ] as Text,
  threshold: ['Limiar de semelhança', 'Similarity threshold', '類似度のしきい値'] as Text,
  response: ['Mapa de semelhança', 'Similarity map', '類似度マップ'] as Text,
  responseNote: [
    'Cada ponto é uma posição testada. Quanto mais amarelo, mais parecido com a área.',
    'Each point is a tested position. The more yellow, the closer to the selected area.',
    '各点は調べた位置を表し、黄色いほど選択範囲に似ています。',
  ] as Text,
  found: ['Regiões encontradas', 'Regions found', '見つかった領域'] as Text,
  foundNote: [
    'A própria área conta e tem semelhança 1.',
    'The selected area itself counts, with a score of 1.',
    '選択範囲自体も類似度1として含まれます。',
  ] as Text,
  capped: ['São desenhadas só as 50 melhores.', 'Only the best 50 are drawn.', '上位50件のみ表示しています。'] as Text,
  flat: [
    'Esta área é lisa demais para comparar. Escolha uma com mais detalhe.',
    'This area is too uniform to compare. Pick one with more detail.',
    'この範囲は均一すぎて比較できません。模様のある部分を選んでください。',
  ] as Text,
  failed: [
    'Não foi possível rodar o experimento neste navegador. Recarregue a página para tentar de novo.',
    'The experiment could not run in this browser. Reload the page to try again.',
    'このブラウザでは実験を実行できませんでした。ページを再読み込みしてください。',
  ] as Text,
  searching: ['Buscando…', 'Searching…', '検索中…'] as Text,
  tryOn: ['Experimente:', 'Try:', '例：'] as Text,
  seeModels: [
    'Veja o que as redes neurais da dissertação geram.',
    'See what the dissertation’s neural networks produce.',
    '修士論文のニューラルネットワークの出力を見る。',
  ] as Text,
  detectCaption: [
    'É busca por modelo (template matching), não uma rede neural: correlação cruzada normalizada em tons de cinza, com supressão de resultados sobrepostos. Escala da busca: 1/',
    'This is template matching, not a neural network: normalized cross-correlation in grayscale, with overlapping results suppressed. Search scale: 1/',
    'ニューラルネットワークではなくテンプレートマッチングです。グレースケールの正規化相互相関を計算し、重なった結果を除いています。検索時の縮尺は1/',
  ] as Text,
}
/** Alvos prontos no quadro de Dead Cells. Conferidos com o OpenCV: cada um acha pelo menos três regiões. */
export const targets: { id: string; name: Text; box: Box; threshold: number }[] = [
  { id: 'key', name: ['Tecla', 'Key', 'キー'], box: { x: 28, y: 624, size: 48 }, threshold: 0.8 },
  {
    id: 'arrow',
    name: ['Seta dourada', 'Golden arrow', '金色の矢印'],
    box: { x: 155, y: 524, size: 32 },
    threshold: 0.8,
  },
  {
    id: 'tick',
    name: ['Divisões da barra', 'Bar ticks', 'バーの目盛り'],
    box: { x: 310, y: 684, size: 16 },
    threshold: 0.9,
  },
]
export type Method = 'nearest' | 'bilinear' | 'bicubic' | 'sharp'

export const viewer = {
  title: [
    'O que os modelos da dissertação geraram',
    'What the dissertation’s models produced',
    '修士論文のモデルによる出力',
  ] as Text,
  help: [
    'Escolha um jogo e dois modelos. O quadrado define a região ampliada nos dois lados.',
    'Pick a game and two models. The square sets the region magnified on both sides.',
    'ゲームと2つのモデルを選んでください。枠の範囲が左右に拡大表示されます。',
  ] as Text,
  dataset: ['Imagem', 'Image', '画像'] as Text,
  left: ['Modelo à esquerda', 'Model on the left', '左のモデル'] as Text,
  right: ['Modelo à direita', 'Model on the right', '右のモデル'] as Text,
  caption: [
    'Imagens das figuras 15 a 17 da dissertação, comprimidas para a web. As marcas e os nomes em vermelho vêm das próprias figuras, que não incluem o quadro original.',
    'Images from figures 15 to 17 of the dissertation, compressed for the web. The red marks and names come from the figures themselves, which do not include the original frame.',
    '修士論文の図15〜17の画像をWeb用に圧縮したものです。赤い枠と文字は論文の図に含まれているもので、元のフレームは図に含まれていません。',
  ] as Text,
}
export const outputs = {
  datasets: [
    {
      id: 'atronach',
      name: 'Skyrim (Atronach Detector)',
      width: 1920,
      height: 1080,
      box: { x: 800, y: 370, size: 360 },
    },
    { id: 'throne', name: 'Throne and Liberty', width: 1920, height: 1080, box: { x: 800, y: 220, size: 360 } },
    { id: 'gameir', name: 'GameIR', width: 1920, height: 1440, box: { x: 640, y: 440, size: 480 } },
  ],
  models: [
    { id: 'hat-antes', name: ['HAT, pré-treinado', 'HAT, pretrained', 'HAT（再学習前）'] as Text },
    { id: 'hat-depois', name: ['HAT, re-treinado', 'HAT, retrained', 'HAT（再学習後）'] as Text },
    {
      id: 'esrgan-antes',
      name: ['Real-ESRGAN, pré-treinado', 'Real-ESRGAN, pretrained', 'Real-ESRGAN（再学習前）'] as Text,
    },
    {
      id: 'esrgan-depois',
      name: ['Real-ESRGAN, re-treinado', 'Real-ESRGAN, retrained', 'Real-ESRGAN（再学習後）'] as Text,
    },
  ],
}
export const outputFile = (dataset: string, model: string) => `/figures/${dataset}-${model}.webp`
