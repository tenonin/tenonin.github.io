import type { Text } from '../i18n/languages'
import { ui } from './ui'

export type Project = {
  id: string
  name: string
  year: string
  tags: string[]
  question: Text
  context?: Text
  method?: Text
  mine?: Text
  video?: string
  note?: Text
  links: { t: Text; url: string }[]
}
export const projects: Project[] = [
  {
    id: 'rastreia',
    name: 'Rastreia PET',
    year: '2023 – 2024',
    tags: ['PyTorch', 'CNN', 'OpenCV'],
    question: [
      'Como localizar um animal perdido a partir de uma foto?',
      'How do you find a lost animal from a photo?',
      '写真から迷子のペットを見つけるには？',
    ],
    context: [
      'Ferramenta da Prefeitura do Recife para cadastrar cães e gatos e localizar animais perdidos, dentro do Conecta Recife. Foi lançada em dezembro de 2024.',
      'A City of Recife tool, inside the Conecta Recife app, to register cats and dogs and find lost animals. It launched in December 2024.',
      'レシフェ市のアプリ「Conecta Recife」内で、犬や猫を登録し、迷子のペットを探すためのツール。2024年12月に公開されました。',
    ],
    mine: [
      'Na Pitang, trabalhei nos modelos que classificam os animais por foto e na extração da cor predominante.',
      'At Pitang, I worked on the models that classify animals from photos and on predominant color extraction.',
      'Pitang在籍時に、写真から動物を分類するモデルと主要な毛色の抽出を担当。',
    ],
    links: [
      {
        t: ui.press,
        url: 'https://www.folhape.com.br/colunistas/folha-pet/rastreia-pet-recife-lanca-ferramenta-para-localizar-animais-perdidos-e-criar-censo-inedito/48182/',
      },
      {
        t: ['Classificador de raças (código)', 'Breed classifier (code)', '犬種・猫種分類器（コード）'],
        url: 'https://github.com/tenonin/cat-dog-breed-classifier',
      },
    ],
  },
  {
    id: 'sr',
    name: 'SRGame',
    year: '2022 – 2025',
    tags: ['PyTorch', 'Real-ESRGAN', 'HAT', 'OpenCV'],
    video: 'super-resolucao',
    question: [
      'Como reconstruir um quadro nítido a partir de uma versão em baixa resolução?',
      'How do you rebuild a sharp frame from a low-resolution version?',
      '低解像度のフレームから鮮明な画像を復元するには？',
    ],
    method: [
      'No TCC, um dataset com 2.441 imagens de 9 jogos, 93% delas de Skyrim. No mestrado, Real-ESRGAN e HAT re-treinados com imagens de jogos.',
      'In the bachelor’s thesis, a dataset of 2,441 images from 9 games, 93% of them from Skyrim. In the master’s, Real-ESRGAN and HAT retrained on game images.',
      '卒業論文では9本のゲームから2,441枚の画像データセットを構築（93%はSkyrim）。修士研究ではReal-ESRGANとHATをゲーム画像で再学習。',
    ],
    mine: [
      'Autoria dos dois trabalhos. Montei o SRGame com 2.259 imagens da base pública Atronach Detector (eccLykta) e 182 enviadas por voluntários, e gerei as versões reduzidas. No mestrado, capturei as imagens de Throne and Liberty, re-treinei os modelos e avaliei os resultados. Os outros dois conjuntos do mestrado são públicos, de outros autores.',
      'Author of both works. I assembled SRGame from 2,259 images of the public Atronach Detector dataset (eccLykta) and 182 sent by volunteers, and generated the reduced versions. In the master’s, I captured the Throne and Liberty images, retrained the models and evaluated the results. The other two sets in the master’s are public, by other authors.',
      '両論文の著者。SRGameは、公開データセットAtronach Detector（eccLykta）の2,259枚と有志提供の182枚から構築し、縮小版を生成。修士研究ではThrone and Libertyの画像収集、モデルの再学習と評価を担当。修士研究の残り2つのデータセットは、他の著者が公開しているものです。',
    ],
    note: [
      'O vídeo compara os quadros originais do TCC com as versões reduzidas em 2, 3 e 4 vezes. Não mostra a saída dos modelos.',
      'The video compares original frames from the bachelor’s thesis with versions reduced 2, 3 and 4 times. It does not show model output.',
      '動画は、卒業論文の元フレームと1/2・1/3・1/4に縮小した画像の比較です。モデルの出力ではありません。',
    ],
    links: [
      { t: ui.code, url: 'https://github.com/tenonin/dataset-games-sr' },
      {
        t: ['Atronach Detector (dados originais)', 'Atronach Detector (source data)', 'Atronach Detector（元データ）'],
        url: 'https://github.com/tesselwait/Atronach_Classifier',
      },
    ],
  },
  {
    id: 'signa',
    name: 'Signa Chatbot',
    year: '2025',
    tags: ['RAG', 'FAISS', 'Flask', 'OpenAI'],
    video: 'signa',
    question: [
      'Como responder clientes de uma empresa de brindes só com o que está no site dela?',
      'How can a promotional gifts company answer customers using only its own website?',
      'ノベルティ企業が、自社サイトの情報だけで顧客の質問に答えるには？',
    ],
    method: [
      'O chatbot coleta o site, transforma as páginas em embeddings e responde com base nos trechos mais próximos da pergunta.',
      'The chatbot scrapes the website, turns pages into embeddings and answers from the passages closest to the question.',
      'チャットボットがサイトを収集して埋め込みに変換し、質問に最も近い文章をもとに回答します。',
    ],
    note: [
      'Nesta gravação, a resposta é o trecho recuperado pela busca. A etapa final, que redige o texto com a OpenAI, ficou desligada.',
      'In this recording the answer is the passage found by the search. The final step, which writes the reply with OpenAI, was turned off.',
      'この動画では、検索で見つかった文章をそのまま表示しています。OpenAIで回答文を生成する最終工程は無効にしています。',
    ],
    links: [{ t: ui.code, url: 'https://github.com/tenonin/signa_chatbot' }],
  },
  {
    id: 'site',
    name: 'tenonin.github.io',
    year: '2026',
    tags: ['React', 'TypeScript', 'Vite', 'GitHub Actions'],
    question: [
      'Como mostrar pesquisa em visão computacional rodando de verdade, sem servidor?',
      'How do you show computer vision research actually running, without a server?',
      'サーバーなしで、コンピュータビジョンの研究を実際に動かして見せるには？',
    ],
    method: [
      'Os algoritmos da bancada foram escritos em TypeScript e são testados contra o OpenCV. A busca roda em um Web Worker. Cada envio passa por auditoria, testes e build antes de ir ao ar, e uma política de segurança bloqueia scripts de fora.',
      'The bench algorithms are written in TypeScript and tested against OpenCV. The search runs in a Web Worker. Every push goes through an audit, tests and a build before release, and a security policy blocks outside scripts.',
      '実験台のアルゴリズムはTypeScriptで実装し、OpenCVの結果と照合してテスト。探索はWeb Workerで実行します。更新のたびに監査・テスト・ビルドを経て公開し、セキュリティポリシーで外部スクリプトを遮断しています。',
    ],
    mine: [
      'Concepção, conteúdo e decisões do projeto. O código foi escrito com assistência de IA (Claude).',
      'Concept, content and project decisions. The code was written with AI assistance (Claude).',
      '企画、内容、方針の決定。コードはAI（Claude）の支援を受けて作成。',
    ],
    links: [{ t: ui.code, url: 'https://github.com/tenonin/tenonin.github.io' }],
  },
]
export const others: { name: string; url: string; text: Text }[] = [
  {
    name: 'dataset-games-sr',
    url: 'https://github.com/tenonin/dataset-games-sr',
    text: [
      'Scripts que geram o SRGame: redução das imagens em três escalas, com e sem degradação, e medida de qualidade.',
      'Scripts that generate SRGame: image reduction at three scales, with and without degradation, and quality measurement.',
      'SRGameを生成するスクリプト。3段階の縮小（劣化あり・なし）と画質評価。',
    ],
  },
  {
    name: 'signa_chatbot',
    url: 'https://github.com/tenonin/signa_chatbot',
    text: [
      'Chatbot com RAG que responde a partir do conteúdo do site de uma empresa.',
      'RAG chatbot that answers from the content of a company’s website.',
      '企業サイトの内容をもとに回答するRAGチャットボット。',
    ],
  },
  {
    name: 'cat-dog-breed-classifier',
    url: 'https://github.com/tenonin/cat-dog-breed-classifier',
    text: [
      'Aplicação Flask que identifica a raça e a cor predominante de cães e gatos por foto.',
      'Flask app that identifies the breed and predominant color of cats and dogs from a photo.',
      '写真から犬・猫の品種と主要な毛色を判定するFlaskアプリ。',
    ],
  },
  {
    name: 'PetFinder',
    url: 'https://github.com/cvjso/PetFinder',
    text: [
      'Trabalho em equipe da disciplina de Deep Learning e NLP.',
      'Team coursework for the Deep Learning and NLP class.',
      '深層学習・自然言語処理の授業でのチーム課題。',
    ],
  },
]
