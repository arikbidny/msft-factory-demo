# msft-factory-demo

[Why build a software factory here](index.html) is an internal brief about how an organization can apply the same delivery process to changes from engineers and coding agents.

The brief describes a software factory that takes a request through an isolated checkout, runs the repository's existing checks, and gives a reviewer the diff, check results, and assumptions. A person decides whether to merge the change.

The brief compares team-owned scripts, a vendor platform, and a shared internal factory. It argues that owning the factory lets the organization enforce its own rules and apply fixes to future changes across teams. It proposes starting with one owner, one repository, and checks the team already trusts.

[About the software factory](about.html) is a short introduction for someone who has not read the brief. It covers what the factory is, the five steps a change goes through, and what people still decide.

## Open the pages locally

Open `index.html` or `about.html` in a web browser. Each page contains everything it needs in one HTML file. It needs no build step, backend, or network connection to view. Keep both files in the same folder so that the links between them work.

## Preview a pull request

The `preview` command in `.factory/setup.json` serves the pull request's `index.html` in the factory's Preview tab. It does not rebuild the page, so run the build below after a change in `site/`.

The Preview tab shows the brief at every address, so the link to the about page shows the brief again. To see the about page, open `about.html` locally.

## Edit the pages

`index.html` and `about.html` in the root are build output. Do not edit them by hand. Edit the source in `site/`, then rebuild:

```bash
cd site
npm ci
npm run build
```

- `site/index.html` holds the brief's text.
- `site/about.html` holds the about page's text. Both pages describe the five steps, so change a step in both files.
- `site/src/styles.css` holds the design of both pages.
- `site/src/main.tsx` mounts the glass navigation and the glass definition card. It repeats the text of both, so change that text in both files.
- `site/src/motion.ts` runs the brief's motion with [Framer Motion](https://motion.dev): the hero's diff writes itself, a rail fills along the five steps as you scroll, and the internal factory's panel fills in. Readers who ask for reduced motion, or have scripts off, get the finished page without motion.

The files in `site/src/components/liquid-glass/` are unmodified copies from [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) at commit `64e8148` (MIT). Do not edit them. Without scripts, the brief shows plain links and a plain card in their place.
