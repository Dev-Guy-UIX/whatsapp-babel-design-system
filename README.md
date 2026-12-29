# WhatsApp Babel Design System

The library behind [WhatsApp Babel](https://ulrich-uix.dev/projects/whatsapp-babel/): 37 React Native components, 164 icons and 850 variables, with a site where you can play with all of them.

- **[Live design system](https://babel.ulrich-uix.dev)**: try the components and copy their code
- **[Case study](https://ulrich-uix.dev/projects/whatsapp-babel/)**: the research and the product behind it
- **[Figma design file](https://www.figma.com/design/H3h7Y8jNHxLtD94c75hRbv/WhatsApp-Babel-Case-Study)**: the variables, styles, icons and components
- **[How it was made](https://ulrich-uix.dev/blogs/whatsapp-babel-design-system/)**: the thinking, and what I would do differently

An independent concept by Ulrich UiX, not affiliated with WhatsApp or Meta.

## Where things are

| Folder | What it holds |
| --- | --- |
| `figma/` | What was exported from the Figma file: variables, styles, icons, component sets |
| `native/` | The React Native components. This is the source the site runs and visitors copy |
| `src/data/components.ts` | What the site says about each component: when to use it, what to avoid, the finding behind it |
| `app/`, `components/` | The site |
| `scripts/generate.mjs` | Turns `figma/` and `native/` into tokens, icons, Markdown, `llms.txt` and the download |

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

## Contributing

Issues and pull requests are welcome. Before you open one, run `npm run typecheck`, then `npm run build && npm start` and `npm run check`. The components run in the browser through React Native Web. They have not been tested on an Android device yet, so reports from real phones help a lot.

## License

The code is open source under the [MIT License](LICENSE). Use it, change it and share it, and keep the license notice.

This is an independent concept. The license does not cover the WhatsApp name, logo or brand, which belong to Meta. It does not cover the chat wallpaper drawing (`chat-doodle.png`) either, which contains the WhatsApp logo, or the sample pictures in `native/people/` and `native/media/`, which show people and brands. The Roboto font files in `public/fonts/` are by Google and keep their own license.

## Publishing

Every merge to `main` goes live at [babel.ulrich-uix.dev](https://babel.ulrich-uix.dev). A pull request gets its own preview link first.
