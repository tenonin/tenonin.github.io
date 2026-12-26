import type { Text } from '../i18n/languages'

export type Job = { org: string; when: Text; role: Text; now?: boolean; items: Text[] }
export const jobs: Job[] = [
  {
    org: 'CESAR',
    now: true,
    when: ['out/2026 – atual', 'Oct 2026 – present', '2026年10月 – 現在'],
    role: [
      'Pesquisador em visão computacional, projeto BehaveDriving',
      'Computer vision researcher, BehaveDriving project',
      'コンピュータビジョン研究員（BehaveDrivingプロジェクト）',
    ],
    items: [
      [
        'Pesquisa em monitoramento do motorista para um escore de direção responsável, em projeto com a UFPE: detecção e rastreamento facial e fotopletismografia remota (rPPG) com câmeras RGB e de infravermelho próximo (NIR).',
        'Research on driver monitoring for a responsible-driving score, in partnership with UFPE: face detection, tracking and remote photoplethysmography (rPPG) with RGB and near-infrared (NIR) cameras.',
        'UFPEとの共同プロジェクトで、責任ある運転スコアのためのドライバーモニタリングを研究。RGBおよび近赤外（NIR）カメラによる顔検出、追跡、遠隔光電容積脈波（rPPG）を担当。',
      ],
      [
        'Treino e adaptação de modelos de visão computacional para vídeo de cabine, com PyTorch e ONNX.',
        'Training and adapting computer vision models for in-cabin video with PyTorch and ONNX.',
        '車内映像向けコンピュータビジョンモデルの学習と適応（PyTorch、ONNX）。',
      ],
      [
        'Definição de protocolos de avaliação e construção de protótipos web.',
        'Designing evaluation protocols and building web prototypes.',
        '評価プロトコルの設計とWebプロトタイプの構築。',
      ],
    ],
  },
  {
    org: 'DI2WIN',
    when: ['jun/2024 – nov/2026', 'Jun 2024 – Nov 2026', '2024年6月 – 2026年11月'],
    role: ['Engenheiro de P&D pleno', 'R&D engineer, mid level', 'R&Dエンジニア（ミドルクラス）'],
    items: [
      [
        'Liderança do projeto e da evolução de um sistema de análise de documentos de ponta a ponta, que detecta figuras e assinaturas com modelos de detecção e segmentação.',
        'Led the design and evolution of an end-to-end document analysis system that detects figures and signatures with detection and segmentation models.',
        '検出・セグメンテーションモデルで図や署名を検出する文書解析システムの設計と改良を主導。',
      ],
      [
        'Otimização do pipeline de aumento de dados do OCR, com 76% menos tempo de processamento e a mesma qualidade.',
        'Optimized the OCR data augmentation pipeline: 76% less processing time at the same model quality.',
        'OCRのデータ拡張パイプラインを最適化し、品質を保ったまま処理時間を76%短縮。',
      ],
      [
        'Infraestrutura de treino com fila e alocação dinâmica de GPU, para vários treinos simultâneos.',
        'Training infrastructure with queues and dynamic GPU provisioning, for several concurrent training runs.',
        'キューとGPUの動的割り当てにより、複数の学習を同時に実行できる基盤を構築。',
      ],
      [
        'Serviços em Docker, implantação com Azure DevOps Pipelines, observabilidade com logs centralizados e testes automatizados agendados.',
        'Docker services, deployment with Azure DevOps Pipelines, observability with centralized logs and scheduled automated tests.',
        'Dockerによるコンテナ化、Azure DevOps Pipelinesでのデプロイ、ログ集約による監視、定期自動テストを整備。',
      ],
      [
        'Pesquisa e construção de uma ferramenta de reconhecimento e segmentação de documentos manuscritos.',
        'Researched and built a handwritten document recognition and segmentation tool.',
        '手書き文書の認識・セグメンテーションツールを研究・開発。',
      ],
      [
        'Engenharia de datasets para clientes de vários setores, incluindo dados manuscritos e algoritmos de pós-processamento.',
        'Dataset engineering for clients in several industries, including handwritten data and post-processing algorithms.',
        'さまざまな業界の顧客向けに、手書きデータや後処理アルゴリズムを含むデータセットを構築。',
      ],
      [
        'Painel de estatísticas de treino e um assistente com LLM que recomenda hiperparâmetros a partir do histórico de experimentos.',
        'Training analytics dashboard and an LLM assistant that recommends hyperparameters from past experiments.',
        '学習状況の分析ダッシュボードと、過去の実験からハイパーパラメータを提案するLLMアシスタントを開発。',
      ],
      [
        'Mentoria de engenheiros, revisões técnicas e decisões de arquitetura para sistemas de ML.',
        'Mentored engineers, ran technical reviews and drove architecture decisions for ML systems.',
        'エンジニアの指導、技術レビュー、MLシステムのアーキテクチャ決定を担当。',
      ],
    ],
  },
  {
    org: 'Pitang',
    when: ['abr/2023 – mai/2024', 'Apr 2023 – May 2024', '2023年4月 – 2024年5月'],
    role: ['Consultor de IA júnior', 'AI consultant, junior', 'AIコンサルタント（ジュニア）'],
    items: [
      [
        'Modelos de classificação com CNN para ajudar a localizar cães e gatos perdidos no Recife e detecção de bordas para extrair a cor predominante dos animais.',
        'CNN classification models to help locate lost cats and dogs in Recife, and edge detection to extract each animal’s predominant color.',
        'レシフェの迷い犬・迷い猫を探すためのCNN分類モデルと、動物の主要な毛色を抽出するエッジ検出を開発。',
      ],
      [
        'Liderança da implantação de modelos de machine learning e deep learning de ponta a ponta.',
        'Led end-to-end deployment of machine learning and deep learning models.',
        '機械学習・深層学習モデルの導入を一貫して主導。',
      ],
      [
        'ROI de 25% para um setor, com consultoria em IA, software e nuvem para equipes internas e clientes.',
        '25% ROI for one business sector through AI, software and cloud consulting for internal teams and clients.',
        '社内外へのAI・ソフトウェア・クラウドのコンサルティングにより、ある部門でROI 25%を達成。',
      ],
      [
        'Gerador de histórias infantis com IA generativa e backends em Node.js, Firebase e Cloud Functions.',
        'Children’s story generator with generative AI, and backends in Node.js, Firebase and Cloud Functions.',
        '生成AIによる児童向け物語ジェネレーターと、Node.js・Firebase・Cloud Functionsのバックエンドを開発。',
      ],
    ],
  },
  {
    org: 'Pitang',
    when: ['mar/2022 – abr/2023', 'Mar 2022 – Apr 2023', '2022年3月 – 2023年4月'],
    role: ['Engenheiro de software júnior', 'Software engineer, junior', 'ソフトウェアエンジニア（ジュニア）'],
    items: [
      [
        'Provas de conceito em IA, chatbots e nuvem, com modelos como GPT-4 e Stable Diffusion.',
        'Proofs of concept in AI, chatbots and cloud, with models such as GPT-4 and Stable Diffusion.',
        'GPT-4やStable Diffusionなどを用いたAI・チャットボット・クラウドの概念実証。',
      ],
      [
        'Backends em Node.js com Google Firebase e Cloud Functions, incluindo extração automática de notas fiscais.',
        'Node.js backends with Google Firebase and Cloud Functions, including automated invoice extraction.',
        'Google FirebaseとCloud Functionsを使ったNode.jsバックエンド（請求書の自動抽出を含む）。',
      ],
      [
        'Plataforma BPMN com Camunda 7, ViteJS e Strapi.',
        'BPMN platform with Camunda 7, ViteJS and Strapi.',
        'Camunda 7・ViteJS・StrapiによるBPMNプラットフォームを構築。',
      ],
    ],
  },
]
