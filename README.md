# Astro Starter Kit: Basics

## EmDash setup

This site uses EmDash with Cloudflare D1 and R2. Run `pnpm install` and
`pnpm dev`, then open `http://localhost:4321/_emdash/admin`. When setting up
a fresh database, include the seed content to import the existing choir pages,
events and site configuration. The local development server also provides a
development-only setup shortcut in its startup output.

Run `pnpm build` to check and build the site. `pnpm deploy` applies and verifies
EmDash's deployment migration manifest against the provisioned production D1
database before deploying using `cf`. Workers Builds supplies its D1-enabled
API token. The contact form uses the `SITE_VERIFY` secret. Complete CMS setup
on the deployed domain and include the seed content there as well.

The production site's photos, logo, favicon, social preview image and radio
interview are managed in EmDash's media library using standard R2 storage.
The seed retains static media URLs for fresh database setup without bundling
large media files into the Worker. The seed also creates the primary navigation
menu.

Use EmDash's Navigation Menus, Site Settings and SEO panels to edit the menu,
site identity, social accounts and metadata. The home cover is in Site Config,
and an Events link appears only when an event is marked visible.

No paid-only Worker Loader or Cloudflare Images binding is required.

```sh
npm create astro@latest -- --template basics
```

[![Open in StackBlitz](https://developer.stackblitz.com/img/open_in_stackblitz.svg)](https://stackblitz.com/github/withastro/astro/tree/latest/examples/basics)
[![Open with CodeSandbox](https://assets.codesandbox.io/github/button-edit-lime.svg)](https://codesandbox.io/p/sandbox/github/withastro/astro/tree/latest/examples/basics)
[![Open in GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/withastro/astro?devcontainer_path=.devcontainer/basics/devcontainer.json)

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

![just-the-basics](https://github.com/withastro/astro/assets/2244813/a0a5533c-a856-4198-8470-2d67b1d7c554)

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   └── Card.astro
│   ├── layouts/
│   │   └── Layout.astro
│   └── pages/
│       └── index.astro
└── package.json
```

Astro looks for `.astro` or `.md` files in the `src/pages/` directory. Each page is exposed as a route based on its file name.

There's nothing special about `src/components/`, but that's where we like to put any Astro/React/Vue/Svelte/Preact components.

Any static assets, like images, can be placed in the `public/` directory.

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
