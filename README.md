# RainFocus UI Challenge

Next.js app with SCSS compiled to CSS, built to match the RainFocus Summit Figma design.

## Requirements

- [Node.js](https://nodejs.org/) 20 or later
- npm (comes with Node.js)

## Setup

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

Then open [http://localhost:3000](http://localhost:3000).

## Styles

Write styles in SCSS. Next.js compiles them to CSS at build time via the `sass` package.

- Global styles and tokens: `src/styles/`
- Component styles: colocated `*.module.scss` files

Shared tokens and mixins can be pulled in with:

```scss
@use "variables" as *;
@use "mixins" as *;
```

Do not use Tailwind, Bootstrap, or other styling libraries.
