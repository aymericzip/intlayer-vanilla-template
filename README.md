# JavaScript without a build step + Intlayer template

A plain HTML and JavaScript page in English, French and Spanish, with no bundler.

[Live demo](https://vanilla.intlayer.org) · [Setup guide](https://intlayer.org/doc/environment/vanilla) · [Intlayer on GitHub](https://github.com/aymericzip/intlayer)

## Get started

```sh
git clone https://github.com/aymericzip/intlayer-vanilla-template.git my-app
cd my-app
npx serve .
```

Open the address shown in the terminal.

## Make it yours

| To                       | Do this                                                                              |
| ------------------------ | ------------------------------------------------------------------------------------ |
| Change a text            | Edit [`src/app.content.mjs`](./src/app.content.mjs), or any other `*.content` file   |
| Add or remove a language | Edit `locales` in [`intlayer.config.mjs`](./intlayer.config.mjs)                     |
| Apply your changes       | Run the `build` and `standalone` commands of [`commands.sh`](./commands.sh)          |
| Translate missing texts  | `npx intlayer fill` ([AI provider setup](https://intlayer.org/doc/concept/cli/fill)) |

## Why Intlayer

- The texts of the page live in one content file, with every language side by side.
- Missing translations are filled by the AI provider you choose, with your own key.

[Read more about Intlayer](https://intlayer.org/doc/why)

## Going further

- [Step-by-step guide](https://intlayer.org/doc/environment/vanilla)
- [Everything a content file can do](https://intlayer.org/doc/concept/content)
- [Configuration options](https://intlayer.org/doc/concept/configuration)
- [Discord](https://discord.gg/7uxamYVeCk) for questions, [GitHub issues](https://github.com/aymericzip/intlayer/issues) for bugs
