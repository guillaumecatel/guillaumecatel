# guillaumecatel

My business card, in the terminal.

```bash
bunx guillaumecatel
```

It opens my portfolio, writes me an email, and starts a project from
[my template](https://github.com/guillaumecatel/guillaumecatel): its name, its
author, its languages, its themes and its contents.

It needs [Bun](https://bun.sh) 1.3.14 or later, and a terminal of 60 × 20 at
least. It is at its best from 130 × 40, in 24-bit colors.

## Keys

| Key     | Use                                           |
| ------- | --------------------------------------------- |
| `↑` `↓` | Move                                          |
| `↵`     | Select, continue                              |
| `space` | Check                                         |
| `esc`   | Back                                          |
| `t`     | Next theme: bauhaus, cherry-blossom, mondrian |
| `d`     | Light or dark                                 |
| `l`     | English or French                             |
| `q`     | Quit                                          |

The mouse works too, on the pictures as well.

## Options

| Option              | Use                                                 |
| ------------------- | --------------------------------------------------- |
| `--theme <name>`    | `bauhaus` (default), `cherry-blossom` or `mondrian` |
| `--mode <mode>`     | `light` or `dark` (default: that of the terminal)   |
| `--lang <language>` | `en` or `fr` (default: that of the system)          |
| `--no-motion`       | Keep the pictures still                             |
| `--template <path>` | Create projects from a local copy of the template   |
| `--version`         | Version of the CLI                                  |

## Development

From the root of the repository:

```bash
bun run cli                 # the CLI, from its source
cd cli && bun test          # every screen size, in an in-memory terminal
cd cli && bun run build     # dist/index.js, what npm serves
```

Run from the repository, "Start a project" copies the working tree. Published, it
downloads `main` from GitHub. In both cases it runs the `scripts/template` of that
version, so the questions always match the template.

- `src/app.ts`: the layout, the keys and the frames
- `src/screens`: the card, and the project
- `src/art`: one animated picture per theme, drawn in half blocks: two square
  pixels per cell
- `src/palettes.ts`: the colors, read from `@guillaumecatel/design-tokens` when the
  CLI is built
- `src/messages.ts`: the texts, in English and French

The interface is drawn by [OpenTUI](https://opentui.com) (MIT).

This package has its own version, from 3.0.0: npm does not accept again those of
an older package of the same name (0.0.0 to 2.4.0).

## License

[MIT](./LICENSE)
