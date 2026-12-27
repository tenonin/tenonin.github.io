# Portfólio de Lucas Andrade Tenório

Site em React, TypeScript e Vite, em português, inglês e japonês: https://tenonin.github.io

## Arquitetura

As dependências apontam sempre para baixo: seções usam componentes, e ambos leem conteúdo e idioma. `src/vision/` não conhece React nem o navegador.

| Pasta             | Responsabilidade                                                                       |
| ----------------- | -------------------------------------------------------------------------------------- |
| `src/sections/`   | Partes da página, na ordem em que aparecem                                             |
| `src/components/` | Peças reutilizáveis: bancada de visão, visualizador de saídas, gráficos, leitor de PDF |
| `src/vision/`     | Algoritmos de imagem: redimensionamento e PSNR                                         |
| `src/content/`    | Textos e dados, sem código de interface                                                |
| `src/i18n/`       | Escolha do idioma, tradução e contexto do React                                        |
| `tests/`          | Testes dos algoritmos (comparados com o OpenCV), do conteúdo e do idioma               |
| `e2e/`            | Testes da interface no Chrome, com o site já construído                                |

Cada idioma tem sua página (`/pt/`, `/en/`, `/ja/`), gerada no build por `vite.config.ts` com o conteúdo pronto, título, descrição e prévia de link próprios. A raiz abre no idioma do visitante.

Para mudar um texto, edite `src/content/`. Cada texto é `[português, inglês, japonês]`.

## Comandos

```
npm install
npm run dev
npm test
npm run build
npm run test:ui   # depois do build; usa o Chrome instalado ou CHROME_PATH
npm run format
```

## Publicação e segurança

- Cada push na `main` roda auditoria, verificação de formato, testes, build e testes da interface, e só publica se tudo passar.
- O site é estático: não tem servidor, banco de dados, login nem chaves.
- Uma Content Security Policy impede o navegador de carregar scripts de fora do site.
- As ações do GitHub são fixadas por commit, com permissões mínimas, e o Dependabot propõe atualizações.

## Direitos

Não há licença de reuso. Textos, trabalhos acadêmicos e vídeos pertencem aos seus autores.
