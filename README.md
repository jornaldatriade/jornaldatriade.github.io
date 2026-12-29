# Tríade Notícias

Site estático. Abra por um servidor ou pelo GitHub Pages.

- `index.html`: cabeçalho, rodapé e contatos.
- `data/noticias.json`: notícias, agenda e municípios. É o único arquivo que muda no dia a dia.
- `js/ilustracoes.js`: um grafismo para cada notícia, ligado pelo `id`.
- `CHANGELOG.md`: registro de cada atualização, com fonte e base legal.

## Trocar a logo

Substitua `assets/logo-triade.png` por um arquivo de mesmo nome. Se o novo arquivo for SVG, salve em `assets/` e mude o `src` da logo no `index.html`.

## Publicação com aprovação

As novidades entram primeiro no branch `revisao`. Só vão para a `main` depois da aprovação do escritório.
