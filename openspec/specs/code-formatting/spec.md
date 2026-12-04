# code-formatting Specification

## Purpose

TBD - created by archiving change fase-10-arreglos-2x. Update Purpose after archive.

## Requirements

### Requirement: One formatter

The repository SHALL format JavaScript, TypeScript, JSON, YAML, CSS and Markdown sources with Prettier using `.prettierrc.json` (2 spaces, double quotes, semicolons, print width 100), excluding build output, generated files (`custom-elements.json`, `llms.txt`, generated README API sections, token build output), lockfiles and changelogs. Staged files SHALL be formatted by lint-staged, and CI SHALL fail when `pnpm run format:check` finds an unformatted file.

#### Scenario: Unformatted file in a PR

- **WHEN** a PR adds a component file indented with tabs
- **THEN** the CI step "Formatting" fails and names the file

### Requirement: LF line endings

`.gitattributes` SHALL normalise text files to LF in the repository and in working trees (`* text=auto eol=lf`), so a build on Windows does not show versioned files as modified.

#### Scenario: Build on Windows

- **GIVEN** a clean checkout on Windows with `core.autocrlf=true`
- **WHEN** `pnpm run build-all` runs
- **THEN** `git status` shows no modified `package.json`

### Requirement: Formatting commit ignored by blame

The commit that reformats the repository SHALL contain no other change and SHALL be listed in `.git-blame-ignore-revs`.

#### Scenario: Blame

- **WHEN** `git blame --ignore-revs-file .git-blame-ignore-revs` runs on a component
- **THEN** lines show the commit that last changed their code, not the formatting commit
