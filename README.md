# Portfólio de Lucas Andrade Tenório

Site em React, TypeScript e Vite, em português, inglês e japonês: https://tenonin.github.io

## Arquitetura

As dependências apontam sempre para baixo: seções usam componentes, e ambos leem conteúdo e idioma.

| Pasta | Responsabilidade |
| --- | --- |
| `src/sections/` | Partes da página, na ordem em que aparecem |
| `src/components/` | Peças reutilizáveis: cartão de projeto, gráficos, leitor de PDF, comparador |
| `src/content/` | Textos e dados, sem código de interface |
| `src/i18n/` | Escolha do idioma, tradução e contexto do React |
| `tests/` | Testes do conteúdo e da escolha de idioma |

Para mudar um texto, edite `src/content/`. Cada texto é `[português, inglês, japonês]`.

## Comandos

```
npm install
npm run dev
npm test
npm run build
```

## Publicação e segurança

- Cada push na `main` roda auditoria, testes e build, e só publica se tudo passar.
- O site é estático: não tem servidor, banco de dados, login nem chaves.
- Uma Content Security Policy impede o navegador de carregar scripts de fora do site.
- As ações do GitHub são fixadas por commit, com permissões mínimas, e o Dependabot propõe atualizações.

## Direitos

Não há licença de reuso. Textos, trabalhos acadêmicos e vídeos pertencem aos seus autores.
