import type { Text } from '../i18n/languages'

export const ui = {
  nav: { tese: ['Pesquisa', 'Research', '研究'], proj: ['Projetos', 'Projects', 'プロジェクト'], exp: ['Experiência', 'Experience', '職歴'], contato: ['Contato', 'Contact', '連絡先'] } as Record<string, Text>,
  role: ['Pesquisador em visão computacional e engenheiro de software', 'Computer vision researcher and software engineer', 'コンピュータビジョン研究者・ソフトウェアエンジニア'] as Text,
  description: ['Lucas Andrade Tenório, pesquisador em visão computacional e engenheiro de software: pesquisa em super-resolução para jogos, com experimentos de visão computacional que rodam no navegador, projetos e experiência.', 'Lucas Andrade Tenório, computer vision researcher and software engineer: research on super-resolution for games, with computer vision experiments that run in the browser, projects and experience.', 'コンピュータビジョン研究者・ソフトウェアエンジニア、Lucas Andrade Tenórioのポートフォリオ。ゲーム向け超解像の研究、ブラウザで動くコンピュータビジョンの実験、プロジェクトと経歴を紹介。'] as Text,
  roles: [
    { h: ['Pesquisa', 'Research', '研究'], p: ['Pesquiso visão computacional no CESAR, em monitoramento de motoristas. No mestrado, estudei como treinar super-resolução para jogos, área em que a indústria não abre dados nem redes.', 'I research computer vision at CESAR, on driver monitoring. In my master’s I studied how to train super-resolution for games, a field where the industry shares neither data nor networks.', 'CESARでコンピュータビジョン（ドライバーモニタリング）を研究。修士課程では、業界がデータもネットワークも公開しない中で、ゲーム向け超解像モデルの学習方法を研究しました。'] },
    { h: ['Engenharia de software', 'Software engineering', 'ソフトウェアエンジニアリング'], p: ['Levo modelos até a produção: APIs e backends, filas de treino em GPU, Docker, implantação automatizada e testes. Liderei um sistema de análise de documentos de ponta a ponta.', 'I take models to production: APIs and backends, GPU training queues, Docker, automated deployment and testing. I led an end-to-end document analysis system.', 'モデルを本番環境まで届けます。API・バックエンド、GPU学習キュー、Docker、デプロイの自動化とテストに対応。文書解析システムの開発を一貫して主導しました。'] },
  ] as { h: Text; p: Text }[],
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
  skills: ['Competências', 'Skills', 'スキル'] as Text,
  edu: ['Formação', 'Education', '学歴'] as Text,
  idiomas: ['Idiomas', 'Languages', '言語'] as Text,
  contact: ['Vamos conversar', 'Get in touch', 'お問い合わせ'] as Text,
  contactText: ['Estou em Recife, Brasil. O e-mail é o melhor caminho.', 'I am based in Recife, Brazil. Email works best.', 'ブラジル・レシフェ在住です。メールでのご連絡が確実です。'] as Text,
  langLabel: ['Idioma', 'Language', '言語'] as Text,
  skip: ['Ir para o conteúdo', 'Skip to content', '本文へ移動'] as Text,
}
