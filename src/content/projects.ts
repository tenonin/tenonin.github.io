import type { Text } from '../i18n/languages'
import { ui } from './ui'

export type Project = { id: string; name: string; year: string; tags: string[]; text: Text; mine?: Text; video?: string; note?: Text; links: { t: Text; url: string }[] }
export const projects: Project[] = [
  { id: 'rastreia', name: 'Rastreia PET', year: '2023 – 2024', tags: ['PyTorch', 'CNN', 'OpenCV'],
    text: ['Ferramenta da Prefeitura do Recife para cadastrar cães e gatos e localizar animais perdidos, dentro do Conecta Recife. Foi lançada em dezembro de 2024.', 'A City of Recife tool, inside the Conecta Recife app, to register cats and dogs and find lost animals. It launched in December 2024.', 'レシフェ市のアプリ「Conecta Recife」内で、犬や猫を登録し、迷子のペットを探すためのツール。2024年12月に公開されました。'],
    mine: ['Na Pitang, trabalhei nos modelos que classificam os animais por foto e na extração da cor predominante.', 'At Pitang, I worked on the models that classify animals from photos and on predominant color extraction.', 'Pitang在籍時に、写真から動物を分類するモデルと主要な毛色の抽出を担当。'],
    links: [{ t: ui.press, url: 'https://www.folhape.com.br/colunistas/folha-pet/rastreia-pet-recife-lanca-ferramenta-para-localizar-animais-perdidos-e-criar-censo-inedito/48182/' }, { t: ['Classificador de raças (código)', 'Breed classifier (code)', '犬種・猫種分類器（コード）'], url: 'https://github.com/tenonin/cat-dog-breed-classifier' }] },
  { id: 'sr', name: 'SRGame', year: '2022 – 2025', tags: ['PyTorch', 'Real-ESRGAN', 'HAT', 'OpenCV'], video: 'super-resolucao',
    text: ['Dataset e modelos de super-resolução para jogos: reconstruir uma imagem nítida a partir de um quadro renderizado em baixa resolução.', 'Super-resolution dataset and models for games: rebuilding a sharp image from a frame rendered at low resolution.', 'ゲーム向け超解像のデータセットとモデル。低解像度で描画されたフレームから鮮明な画像を復元します。'],
    note: ['O vídeo compara os quadros originais do TCC com as versões reduzidas em 2, 3 e 4 vezes. Não mostra a saída dos modelos.', 'The video compares original frames from the bachelor’s thesis with versions reduced 2, 3 and 4 times. It does not show model output.', '動画は、卒業論文の元フレームと1/2・1/3・1/4に縮小した画像の比較です。モデルの出力ではありません。'],
    links: [{ t: ui.code, url: 'https://github.com/tenonin/dataset-games-sr' }] },
  { id: 'signa', name: 'Signa Chatbot', year: '2025', tags: ['RAG', 'FAISS', 'Flask', 'OpenAI'], video: 'signa',
    text: ['Chatbot para uma empresa de brindes: coleta o site, transforma as páginas em embeddings e responde com base nos trechos mais próximos da pergunta.', 'Chatbot for a promotional gifts company: it scrapes the website, turns pages into embeddings and answers from the passages closest to the question.', 'ノベルティ企業向けチャットボット。サイトを収集して埋め込みに変換し、質問に最も近い文章をもとに回答します。'],
    note: ['Nesta gravação, a resposta é o trecho recuperado pela busca. A etapa final, que redige o texto com a OpenAI, ficou desligada.', 'In this recording the answer is the passage found by the search. The final step, which writes the reply with OpenAI, was turned off.', 'この動画では、検索で見つかった文章をそのまま表示しています。OpenAIで回答文を生成する最終工程は無効にしています。'],
    links: [{ t: ui.code, url: 'https://github.com/tenonin/signa_chatbot' }] },
]
export const others: { name: string; url: string; text: Text }[] = [
  { name: 'cat-dog-breed-classifier', url: 'https://github.com/tenonin/cat-dog-breed-classifier', text: ['Aplicação Flask que identifica a raça e a cor predominante de cães e gatos por foto.', 'Flask app that identifies the breed and predominant color of cats and dogs from a photo.', '写真から犬・猫の品種と主要な毛色を判定するFlaskアプリ。'] },
  { name: 'PetFinder', url: 'https://github.com/cvjso/PetFinder', text: ['Trabalho em equipe da disciplina de Deep Learning e NLP.', 'Team coursework for the Deep Learning and NLP class.', '深層学習・自然言語処理の授業でのチーム課題。'] },
]
