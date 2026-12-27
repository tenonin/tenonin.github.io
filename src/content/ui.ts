import type { Text } from '../i18n/languages'

export const ui = {
  nav: {
    sobre: ['Sobre', 'About', '自己紹介'],
    exp: ['Experiência', 'Experience', '職歴'],
    tese: ['Pesquisa', 'Research', '研究'],
    proj: ['Projetos', 'Projects', 'プロジェクト'],
    competencias: ['Competências', 'Skills', 'スキル'],
  } as Record<string, Text>,
  role: [
    'Pesquisador em visão computacional e engenheiro de pesquisa e desenvolvimento',
    'Computer vision researcher and R&D engineer',
    'コンピュータビジョン研究者・研究開発エンジニア',
  ] as Text,
  photo: ['Foto de Lucas Andrade Tenório', 'Photo of Lucas Andrade Tenório', 'Lucas Andrade Tenórioの写真'] as Text,
  cv: ['Currículo em inglês (PDF)', 'CV (PDF)', '英文履歴書（PDF）'] as Text,
  description: [
    'Lucas Andrade Tenório, pesquisador em visão computacional e engenheiro de pesquisa e desenvolvimento (P&D): pesquisa em super-resolução para jogos, com experimentos de visão computacional que rodam no navegador, projetos e experiência.',
    'Lucas Andrade Tenório, computer vision researcher and research and development (R&D) engineer: research on super-resolution for games, with computer vision experiments that run in the browser, projects and experience.',
    'コンピュータビジョン研究者・研究開発（R&D）エンジニア、Lucas Andrade Tenórioのポートフォリオ。ゲーム向け超解像の研究、ブラウザで動くコンピュータビジョンの実験、プロジェクトと経歴を紹介。',
  ] as Text,
  roles: [
    {
      h: ['Pesquisa', 'Research', '研究'],
      p: [
        'Visão computacional no CESAR, para monitorar motoristas, e mestrado em super-resolução para jogos.',
        'Computer vision at CESAR, for driver monitoring, and a master’s on super-resolution for games.',
        'CESARでドライバーモニタリングのためのコンピュータビジョンを研究。修士研究はゲーム向け超解像。',
      ],
    },
    {
      h: ['Pesquisa e desenvolvimento (P&D)', 'Research and development (R&D)', '研究開発（R&D）'],
      p: [
        'Levo modelos à produção, da API à implantação. Reduzi em 76% o tempo do aumento de dados de um OCR, com a mesma qualidade.',
        'I take models to production, from API to deployment. I cut the data augmentation time of an OCR pipeline by 76% at the same quality.',
        'APIからデプロイまで、モデルを本番環境へ。OCRのデータ拡張の処理時間を、品質を保ったまま76%短縮。',
      ],
    },
    {
      h: ['Formação e tecnologias', 'Education and tools', '学歴・技術'],
      p: [
        'Mestrado em Engenharia de Software pela CESAR School. Python, PyTorch, OpenCV, ONNX, Docker e Azure DevOps.',
        'M.Sc. in Software Engineering from CESAR School. Python, PyTorch, OpenCV, ONNX, Docker and Azure DevOps.',
        'CESAR Schoolソフトウェア工学修士。Python、PyTorch、OpenCV、ONNX、Docker、Azure DevOps。',
      ],
    },
  ] as { h: Text; p: Text }[],
  backdrop: [
    'O fundo é um quadro de Skyrim. Ele começa a 1/32 da resolução e fica nítido conforme você desce a página.',
    'The background is a Skyrim frame. It starts at 1/32 of its resolution and gets sharper as you scroll down.',
    '背景はSkyrimのフレームです。解像度1/32から始まり、ページを下へ進むほど鮮明になります。',
  ] as Text,
  details: ['Como foi feito', 'How it was made', '開発の詳細'] as Text,
  site: 'Lucas Andrade Tenório',
  more: ['Mais atividades', 'More responsibilities', 'その他の業務'] as Text,
  thesis: ['Dissertação', 'Dissertation', '修士論文'] as Text,
  figure: ['Figura', 'Figure', '図'] as Text,
  asks: ['Pergunta', 'Question', '問い'] as Text,
  context: ['Contexto', 'Context', '背景'] as Text,
  method: ['Método', 'Method', '手法'] as Text,
  expTitle: ['Experiência', 'Experience', '職歴'] as Text,
  projTitle: ['Projetos', 'Projects', 'プロジェクト'] as Text,
  repos: ['Repositórios', 'Repositories', 'リポジトリ'] as Text,
  mine: ['Minha parte', 'My part', '担当'] as Text,
  code: ['Código', 'Code', 'コード'] as Text,
  press: ['Notícia do lançamento', 'Launch coverage (Portuguese)', 'リリース記事（ポルトガル語）'] as Text,
  edu: ['Formação', 'Education', '学歴'] as Text,
  idiomas: ['Idiomas', 'Languages', '言語'] as Text,
  needsScript: [
    'Esta parte é interativa e precisa de JavaScript.',
    'This part is interactive and needs JavaScript.',
    'この部分はインタラクティブで、JavaScriptが必要です。',
  ] as Text,
  langLabel: ['Idioma', 'Language', '言語'] as Text,
  skip: ['Ir para o conteúdo', 'Skip to content', '本文へ移動'] as Text,
}
