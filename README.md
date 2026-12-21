# impossible-ports-inc.github.io

The [Impossible Ports Inc](https://impossible-ports-inc.github.io) website, built with [Astro](https://astro.build).

```sh
npm install
npm run dev      # local preview
npm test         # search tests
npm run build    # type check and build into dist/
npm run previews # render link preview images into dist/og/, after a build (needs Chrome)
```

Pushing to `main` builds and deploys the site with GitHub Actions. Pull requests are built, not deployed.

## Add or update a port

One Markdown file per port in `src/content/ports/`; the file name becomes the URL. Please open one PR per port.

We do not list ports based on leaked source code. Decompilations, open-source engines and original code are fine.

```md
---
title: My Port
description: One sentence for the card.
updated: 2026-12-21        # latest release, not last commit; sets the order
game: The Original Game
platform: Nintendo 64      # optional, platform of the version it is ported from
authors: [someone]
stage: released            # or upcoming: announced, or still early in development
status: Playable
basedOn: some decompilation # optional
ownFiles: true             # optional, needs the player's own game files
source: https://github.com/someone/my-port # optional
website: https://example.com # optional
youtube:                   # optional, up to 3; the author's own video first, then press coverage
  - url: https://www.youtube.com/watch?v=xxxxxxxxxxx
    title: Title of the video
    channel: Name of the channel
onlineBuilder: https://example.com/build # optional, builds a disc image in the browser
image: /images/my-port.jpg # optional, in public/images; otherwise a title card is drawn
imageCredit:               # optional
  name: someone
  url: https://example.com/where-it-comes-from
---

Longer description.
```

For `image`, use a screenshot of the port itself, not the original game or its box art, at most 800 pixels wide, and credit it.

Leave out what the author has not said, rather than guessing.

The home page shows the 5 most recently updated released ports and the 2 most recently updated upcoming ones. The list tracks releases, not code drops: change `updated` when a port gets a new release, not when its repository changes. For an upcoming port, use the date of the author's latest announcement.

## Add a news entry

One Markdown file per entry in `src/content/news/`, with `title`, `description`, `date`, and optionally `image` and `imageAlt`. The home page shows the newest 3. Please open one PR per entry.
