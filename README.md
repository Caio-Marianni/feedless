# Feedless

Extensao de navegador (Firefox primeiro) que bloqueia distracoes como
**YouTube Shorts** e **Instagram Reels**. Bloqueio de anuncios e TikTok entram
nas proximas fases.

## Stack

- Manifest V3 (perfil Firefox / Gecko)
- TypeScript
- Build com esbuild
- `web-ext` para rodar e empacotar
- `webextension-polyfill` (API `browser.*`, portavel para Chrome no futuro)

## Como rodar (desenvolvimento)

```bash
npm install

# Terminal 1 - recompila ao salvar
npm run watch

# Terminal 2 - abre o Firefox com a extensao e recarrega sozinho
npx web-ext run --source-dir dist
```

Atalho de uma vez so (sem auto-rebuild de TS):

```bash
npm run dev
```

### Carregar manualmente (sem web-ext)

1. `npm run build`
2. Abra `about:debugging` no Firefox
3. "Este Firefox" -> "Carregar extensao temporaria..."
4. Selecione `dist/manifest.json`

## Scripts

| Script              | O que faz                                   |
| ------------------- | ------------------------------------------- |
| `npm run build`     | Gera a extensao em `dist/`                   |
| `npm run watch`     | Recompila ao salvar                          |
| `npm run typecheck` | Checagem de tipos (sem emitir)              |
| `npm run dev`       | Build + abre no Firefox                      |
| `npm run package`   | Gera o `.zip` em `web-ext-artifacts/`        |

## Estrutura

```
src/
  manifest.json        Manifesto MV3 (Firefox)
  config/sites.ts      Seletores por site (ponto unico de manutencao)
  content/             Scripts injetados nas paginas
    youtube.ts         Esconde Shorts + redireciona /shorts -> /watch
    instagram.ts       Esconde Reels + bloqueia /reels/
    style-hider.ts     Helper de ocultar via CSS
    spa.ts             Detecta navegacao em apps SPA
  storage/settings.ts  Ler/salvar config em browser.storage.sync
  types/settings.ts    Modelo de configuracao + padroes
  background/index.ts  Inicializa a config na instalacao
  popup/               UI de liga/desliga por site
```

## Observacao de manutencao

YouTube e Instagram mudam o HTML com frequencia. Se algo parar de ser
escondido, ajuste os seletores em [`src/config/sites.ts`](src/config/sites.ts).

Como conferir um seletor: abra o site, F12 -> Console, e rode
`document.querySelectorAll('<seletor>').length`. Se der `0`, o markup mudou.

### Historico de mudancas de markup

- **jun/2026 — YouTube:** Shorts migraram para o componente
  `ytm-shorts-lockup-view-model`, dentro de `grid-shelf-view-model`. Os
  seletores antigos (`ytd-reel-shelf-renderer`, `ytd-rich-item-renderer`)
  pararam de bater e viraram fallback.
