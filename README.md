# Sidharth Khabiya — Portfolio

Personal portfolio built with React, TypeScript, and Vite.

## Develop locally

Install dependencies, then start the Vite development server:

```sh
npm install
npm run dev
```

Vite prints the local URL in the terminal.

## Available commands

```sh
npm run dev      # Start the development server
npm run build    # Type-check and create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project layout

- `src/data/portfolioData.ts` contains the experience and project entries.
- `src/components/` contains the sidebar, navigation, social links, About section, and experience and project cards. Component styles live alongside the components.
- `src/assets/projects/` contains project logos and images.
- `src/assets/socials/` contains the GitHub and LinkedIn icons.
- `src/assets/navigation/` contains the résumé linked from the navigation.

To update portfolio content, edit `portfolioData.ts`. To replace an image, update the corresponding file under `src/assets/`.


Heavily inspired by [Brittany Chiang](https://brittanychiang.com/).