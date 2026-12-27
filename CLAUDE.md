# merchlight.com — como trabalhamos

Este é o site público da MerchLight, a app Shopify do Paulo. Está alojado no GitHub Pages. As regras completas, o funil e o processo estão no `CLAUDE.md` do repositório **store-watch**. Estas são as regras que mais contam aqui:

- **8 línguas sempre:** `/`, `/es/`, `/pt-br/`, `/pt/`, `/fr/`, `/de/`, `/sv/`, `/hi/`.
  - Os textos do diagnóstico estão nos blocos `TEXT` e `RP` de `check/check.js`.
  - No fim, confirma as 8 línguas a correr.
- **Diagnóstico grátis:** a lógica está em `check/check.js`.
  - Quando o mudas, sobe o `?v=` nas 8 páginas `*/check/index.html`.
  - A nota pública vai até 70.
- **Esboço primeiro:** antes de qualquer mudança visual, mostra uma imagem ao Paulo e espera o "sim".
- **Nome do Paulo:** só aparece na página About. Fica fora dos rodapés e de outras páginas.
- **Testar antes de entregar:**
  - Usa um servidor local (`python3 -m http.server`) e o Playwright, com um resultado simulado. A API recusa localhost.
  - Testa no telemóvel (390px) e no computador.
  - Fecha o popup da nota (`#ck-close`) antes de testar o resultado.
- **Entrega:** o Claude não faz push.
  - Escreve os ficheiros, com fins de linha CRLF, em `C:\Users\raini\projetos\merchlight-site`, depois de confirmar que são iguais ao `origin/main`.
  - Dá ao Paulo os comandos de `git add`/`commit`/`push`.
  - Se o push for recusado: `git pull --rebase` e depois `git push`.
- **Imagens dos anúncios:** ficam em `assets/ads/`. A Meta vai buscá-las pelo link público, por isso a imagem tem de estar no ar antes de se criar o anúncio.
