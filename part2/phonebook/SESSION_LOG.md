# Coding Session Log

Use this file to record a summary at the end of each coding session.

## Log Protocol

At the end of a session, compare the codebase with the baseline captured at the start of that session.

For each entry, include:

- **Date**
- **Working on**
- **Changes made**
- **Next time**

## Baseline

- Repository commit: `c35f834`
- Workspace snapshot: Git status and diffs at session start

<!--
Example entry:

## 2026-12-06

### Working on
- Replacing the Vite starter README with project-specific documentation.

### Changes made
- Added setup instructions, features, technologies, and npm scripts to README.md.
- Added this coding session log.

### Next time
- Continue implementing the phonebook exercises.
-->

## 2026-12-08

### Working on
- Building the phonebook app in `part2/phonebook`.

### Changes made
- Built a componentized phonebook interface with filtering, person entry, and person rendering components.
- Connected the app to the local JSON Server API to load and create people, including name and number fields and duplicate-name checking.
- Added case-insensitive name filtering and renamed the individual row component from `Name` to `Person`.
- Started delete functionality: person rows pass their IDs to the app, which confirms deletion, calls the delete service, and updates the displayed list.

### Next time
- Update the displayed list only after the delete request succeeds and handle request failures.
- Remove the unused delete button and temporary debug logging.
