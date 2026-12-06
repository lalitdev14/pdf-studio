# NYU Courant MSIS + ITP page redesign

Static pages. No framework, no build step: open `index.html` in a browser.
The only external resource is Google Fonts (Open Sans).

```
msis-redesign/
├── index.html          MSIS landing page (markup only)
├── itp.html            ITP course page (markup only)
├── students.html       current student profiles (photo grid from STUDENTS)
└── assets/
    ├── site.css        shared styles: color/font tokens, light + dark themes,
    │                   Courant header, side menu, sections, components, footer
    ├── itp.css         ITP-only styles (load after site.css)
    ├── site.js         shared helpers (window.U: esc, ini, av, chips, tabs, …),
    │                   side menu, mobile menu, hero art, section highlighting
    ├── msis-data.js    MSIS content lists (edit these to update the page)
    ├── msis.js         MSIS interactions (needs msis-data.js first)
    └── itp.js          ITP interactions (project phase stepper)
```

## Load order

- `index.html`: `site.css`, then at the end of `<body>`: `msis-data.js`, `site.js`, `msis.js`
- `itp.html`: `site.css`, `itp.css`, then at the end of `<body>`: `site.js`, `itp.js`

## Side menu

The left menu is defined once in `assets/site.js` (the `groups` list) and
built into `<aside id="sideMenu" data-page="msis|itp|students">` on every
page, so it stays identical everywhere. `data-page` decides which group opens
and which link is marked as the current page. Edit the menu only there.

## Updating content

Most text is plain HTML in the two pages; each section starts with a comment
such as `<!-- ADVISOR -->` and has an `id` the side menu links to.

Lists and interactive blocks come from `assets/msis-data.js`:

| Variable      | Controls                                         |
|---------------|--------------------------------------------------|
| `courses`     | sample courses (code, name, school, topic)       |
| `careers`     | typical roles by employer type                   |
| `trends`      | Why Now trend tabs and related courses           |
| `INTERNSHIPS` | internship companies list                        |
| `FACULTY`     | faculty cards                                    |
| `ALUMNI`      | outcome figures and alumni spotlights            |
| `STUDENTS`    | current student directory: name, cohort, background, photo, LinkedIn |
| `RECOGNITION` | rankings, analyst quotes, highlight tiles        |
| `REQS`        | Stern / Courant requirements breakdown           |
| `ITP_URL`     | where ITP links point (`itp.html`)               |

Images live in `assets/images/` (hero, students, alumni, faculty,
recognition); see `assets/images/README.md` for sizes and where each is set.

Empty lists show labelled placeholders; adding entries replaces them.
List only students who agreed to appear, and only published, linkable
rankings and quotes.

## Theming

All colors and fonts are CSS variables on `:root` at the top of `site.css`
(`--red` Courant crimson, `--nyu` NYU violet, `--bg`, `--fg`, ...). Dark mode
redefines the same variables, so components need no theme-specific rules.

## Demo builds

`.concept` in `site.css` styles the "design concept, not an official NYU page"
bar that demo and preview builds add at the top of `<body>`.

## Django CMS versions

Content-only Django CMS snippets of the MSIS and ITP pages are in the
[CRM_MSIS](https://github.com/lalitdev14/CRM_MSIS) repo.

## Code conventions

- Plain modern JavaScript, one small IIFE per file, no libraries.
- Shared helpers live once in `site.js` on `window.U`; page scripts destructure what they need.
- Content lives in `msis-data.js`; scripts only render it.
- Short, descriptive names (`showCourses`, `tabs`, `chips`) with a one-line comment per helper and section.
