# John Fred Macapaz: portfolio

A single-page portfolio built with React, TypeScript and Vite. The styling is hand-written CSS with no UI framework.

## Editing the content

Everything the site says (bio, projects, stack, education, contact details) lives in `src/data.ts`. Add a project by adding an entry to the `projects` array; set `repo` or `live` on it to show links.

## Running it

```
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`.

## Notes

The contact form has no backend. It opens the visitor's email app with the message filled in.
