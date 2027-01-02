# msft-factory-demo

[Why build a software factory here](index.html) is a single-page internal brief about how an organization can apply the same delivery process to changes from engineers and coding agents.

The page describes a software factory that takes a request through an isolated checkout, runs the repository's existing checks, and gives a reviewer the diff, check results, and assumptions. A person decides whether to merge the change.

The brief compares team-owned scripts, a vendor platform, and a shared internal factory. It argues that owning the factory lets the organization enforce its own rules and apply fixes to future changes across teams. It proposes starting with one owner, one repository, and checks the team already trusts.

## Open the page locally

Open `index.html` in a web browser. The page contains its content, styles, scripts, and font in one HTML file. It needs no build step, backend, or network connection to view.

## Preview a pull request

The `preview` command in `.factory/setup.json` serves the pull request's `index.html` in the factory's Preview tab. It does not rebuild the page, so run the build below after a change in `site/`.

## Edit the page

`index.html` in the root is build output. Do not edit it by hand. Edit the source in `site/`, then rebuild:

```bash
cd site
npm ci
npm run build
```

- `site/index.html` holds the page's text and the hero illustration.
- `site/src/styles.css` holds the design.
- `site/src/main.tsx` mounts the glass navigation and the glass definition card. It repeats the text of both, so change that text in both files.
- `site/src/motion.ts` runs the page's motion with [Framer Motion](https://motion.dev): the hero's changes run through the factory, a rail fills along the five steps as you scroll, and the internal factory's panel fills in. Readers who ask for reduced motion, or have scripts off, get the finished page without motion.

The files in `site/src/components/liquid-glass/` are unmodified copies from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) at commit `64e8148` (MIT). Do not edit them. Without scripts, the page shows plain links and a plain card in their place.
