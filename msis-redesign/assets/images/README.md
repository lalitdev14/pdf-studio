# Images

| Folder         | Used for                          | Size / shape                       | Referenced from |
|----------------|-----------------------------------|------------------------------------|-----------------|
| `hero/`        | Banner photo behind the title box | landscape, at least 2000x900 px    | `data-hero` on the hero section in `index.html` / `itp.html` |
| `students/`    | Current student cards             | square, at least 200x200 px        | `photo` in `STUDENTS` (`msis-data.js`) |
| `alumni/`      | Alumni spotlight cards            | square, at least 200x200 px        | `photo` in `ALUMNI.spotlights` |
| `faculty/`     | Faculty and advisor cards         | square, at least 200x200 px        | `photo` in `FACULTY` |
| `brand/`       | Header torch (`torch.png`)        | transparent PNG                    | header in every page |
| `recognition/` | Recognition highlight tiles       | landscape, at least 1200x800 px    | `image` in `RECOGNITION.highlights` |

Use lower-case file names without spaces (for example `jane-doe.jpg`), JPG or
PNG, and compress large photos before adding them. Paths are written relative
to the page, e.g. `"assets/images/students/jane-doe.jpg"`.

Anything without a photo falls back to initials (people) or the generated art
(hero and tiles). Only use photos people have agreed to publish.
