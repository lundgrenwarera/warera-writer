# War Era Writer

A better way to draft articles for War Era. Multi-draft rich-text editor with a shared image library, user-saved templates, and the same toolbar War Era's own editor exposes.

Live: https://lundgrenwarera.github.io/warera-writer/

## What it does

- **Auto-saves** the current draft to your browser as you type.
- **Multiple drafts** — snapshot the current editor content under a name, load it back later, switch between three articles at once.
- **Image library** shared across drafts. Paste a URL from any host War Era accepts (imgur, giphy, tenor, postimg, cloudinary, imgbb, imagebam), drag the thumbnail into the editor.
- **User templates** — save the current draft as a template, spin up a new article from it with one click.
- **Full War Era toolbar** — headings, formatting, alignment (text and images), lists, quotes, code blocks, rules, links, images, YouTube embeds, every font the in-game editor offers.
- **Copy-paste round-trip** — both editors run TipTap with matching extensions, so the HTML you copy out lands identically in War Era.

## How to publish from the tool

1. Write your article.
2. Click **⎘ Copy HTML** in the top right.
3. Open War Era's new-article page and paste into the body.
4. Publish.

## Local dev

```
pnpm install
pnpm dev
```

## License

MIT. Not affiliated with War Era.
