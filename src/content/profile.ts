import type { Text } from '../i18n/languages'

export const contact = {
  email: 'luante2000@gmail.com',
  photo: '/figures/lucas.webp',
  cv: '/docs/lucas-tenorio-cv-en.pdf',
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/lucasatenorio/' },
    { label: 'GitHub', url: 'https://github.com/tenonin' },
  ],
}
export const skills: { h: Text; items: (string | Text)[] }[] = [
  {
    h: ['Visão computacional e ML', 'Computer vision and ML', 'コンピュータビジョン・ML'],
    items: [
      'PyTorch',
      'OpenCV',
      'ONNX Runtime',
      'MediaPipe',
      'scikit-learn',
      'OCR',
      'rPPG',
      ['Rastreamento', 'Tracking', 'トラッキング'],
    ],
  },
  { h: ['LLMs', 'LLMs', 'LLM'], items: ['RAG', 'Embeddings', 'FAISS', 'OpenAI API'] },
  {
    h: ['Engenharia', 'Engineering', 'エンジニアリング'],
    items: ['Python', 'C', 'Node.js', 'Flask', 'Docker', 'Azure DevOps', 'GCP', 'Git'],
  },
  { h: ['Dados', 'Data', 'データ'], items: ['NumPy', 'SciPy', 'Pandas', 'Matplotlib', 'Seaborn'] },
]
export const education: { t: Text; s: string; y: string }[] = [
  {
    t: ['Mestrado em Engenharia de Software', 'M.Sc. in Software Engineering', 'ソフトウェア工学修士'],
    s: 'CESAR School',
    y: '2023 – 2025',
  },
  {
    t: ['Bacharelado em Ciência da Computação', 'B.Sc. in Computer Science', 'コンピュータサイエンス学士'],
    s: 'CESAR School',
    y: '2019 – 2022',
  },
]
export const spoken: Text = [
  'Português nativo, inglês avançado',
  'Native Portuguese, advanced English',
  'ポルトガル語（母語）、英語（上級）',
]
