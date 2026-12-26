# WhatsApp Babel Design System

The library behind [WhatsApp Babel](https://ulrich-uix.dev/projects/whatsapp-babel/): 30 React Native components, 164 icons and 830 variables, with a site where you can play with all of them.

Live at **https://whatsapp-babel.vercel.app**. An independent concept by Ulrich UiX, not affiliated with WhatsApp or Meta.

## Where things are

| Folder | What it holds |
| --- | --- |
| `figma/` | What was exported from the Figma file: variables, styles, icons, component sets |
| `native/` | The React Native components. This is the source the site runs and visitors copy |
| `src/data/components.ts` | What the site says about each component: when to use it, what to avoid, the finding behind it |
| `app/`, `components/` | The site |
| `scripts/generate.mjs` | Turns `figma/` and `native/` into tokens, icons, Markdown, `llms.txt`, the skill and the download |

Do not edit `native/tokens.ts`, `native/icon-data.ts`, `app/theme.css` or `src/data/*.json`. They are generated.

## Working on it

```
npm install
npm run dev        # http://localhost:4320
npm run generate   # after changing figma/ or native/
npm run typecheck
npm run build && npm start
npm run check      # with the site running
```

The generator stops if a component asks for a token that does not exist. The check stops on a hand-written color, a dead link or a missing page.
