# Design System UI Kit 

A **UI Kit pattern library** based on **Web Components**.

## 🔧 Tech Stack 
- Atomico with Shadow DOM.
- Vite for development and building.
- Vitest + jsdom (`atomico/test-dom`, `@open-wc/testing`) for testing.
- ESLint (with `jsx-a11y`) and TypeScript checks, enforced by a Husky pre-commit hook and CI.
- Storybook as the documentation tool.
- Style dictionary for token management.
- Npm Workspaces for managing a multi-package monorepo.


⚠️ **Important:** : This project requires **npm v7+** to properly support workspaces.


## 🚀 Installation

From the **project root**, run:

````
npm install --workspaces
npm run build-all
````

> `lib/`, `types/`, `wrapper/` (in each package) and `public/themes/css/` are **build output**: they are
> not versioned and must never be edited by hand. Change the files in `src/` (or `packages/ds-tokens/tokens`)
> and run `npm run build-all` again.

## 🛠️ Development

**Start a package** in dev mode:

`````
npm run start <path-to-package> 
# Example:
npm run start packages/ds-button
`````

## 📦Build

#### Exports
Generate production-ready export files to be consumed by other applications.

`````
# Export a single component
npm run build:exports <path-to-package> 

# Export all components
npm run exports-all
`````

#### Build Package(s)

`````
# Build a single component
npm run build <path-to-package> 

# Build all components
npm run build-all
`````

## 🖼️ Storybook
Storybook provides documentation for each web component, including:

- Installation instructions
- Component functionality
- Attributes & properties
- Events
- Available CSS properties

Run Storybook locally (stories import the built packages, so build first):

`````
npm run build-all
npm run storybook
`````


## 📦 Add Dependencies to a Package
When using npm workspaces, dependencies must be installed from the root, targeting the correct package.

`````
npm install <dependency-name> -w <path-to-package>

# Example: install "dep" in ds-button package
npm install dep -w packages/ds-button
`````

More info: [npm workspaces documentation](https://docs.npmjs.com/cli/v7/using-npm/workspaces)


## 🔍 Quality checks

`````
npm run lint        # ESLint (JS/TS + accessibility rules for JSX)
npm run lint:fix    # apply safe autofixes
npm run typecheck   # tsc on every package (no emit)
`````

A Husky **pre-commit** hook runs ESLint on the staged files (`lint-staged`). It is installed
automatically by `npm install` (the `prepare` script).

CI (`.github/workflows/ci.yml`) runs on every pull request: lint → build → typecheck → tests with
coverage → `npm audit` of runtime dependencies → Storybook build. On `main`, Storybook is deployed
and the release job runs only after all of those pass.

## ✅ Testing
Tests run with [Vitest](https://vitest.dev/) in jsdom, using `fixture` from `atomico/test-dom`
or [@open-wc/testing](https://open-wc.org/docs/testing/helpers/). Each package keeps its specs next
to the component (`src/components/*.spec.tsx`) and must reach **70% coverage** (lines, statements,
functions and branches); below that, `test-all` and CI fail.

Run all tests with coverage:

`````
npm run test-all 
`````

Run tests with coverage for a specific package:

`````
npm run test:coverage -w <path-to-package> 
`````

Run tests in watch mode for a specific package:
`````
npm run test:watch -w <path-to-package>
`````


✨ With this workflow, the Design System remains scalable, maintainable, and consistent across projects.

## 👤 Author / Ownership

This Design System UI Kit (demo)is created and maintained by:
- Karin Escobar
- Email : km.escobartoledo@gmail.com
- GitHub : [@karinmelissa](https://github.com/karinmelissa)