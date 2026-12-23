# betterenglishin30days
Better English in 30 Days karya Mr B membantu pembelajar dewasa yang sudah mengenal dasar English tetapi masih ragu berbicara. Dengan latihan 10–15 menit per sesi, 12 bab, tantangan harian, habit tracker, ungkapan praktis, dan ringkasan grammar, kamu diajak membangun kebiasaan serta keberanian menggunakan English. Mulai dari satu kalimat sederhana

## Grammar Academy

The site is static HTML, CSS, and JavaScript. GitHub Pages serves the root of
`main`. There is no install or build step. Serve the repository over HTTP
with `python3 -m http.server 8000`, then open `/grammar-academy/`.

- `grammar-academy/lessons.js` defines lesson IDs, families, suggested CEFR levels,
  application tags, and supporting examples. Keep lesson IDs stable for shared
  links and progress saved in the browser.
- `grammar-academy/expanded-material.js` contains the supplied expanded guide,
  with ten graded questions and five self-reviewed writing exercises per lesson.
- A link such as `grammar-academy/?lesson=present-perfect` loads the shared lesson
  view. Directory URLs can preselect an academic application with
  `?application=4#roadmap` (IELTS).
- The quiz accepts the requested full forms, ignoring case, extra whitespace,
  and optional final punctuation. The practice level and scores support study
  planning and do not constitute CEFR certification.
- Academy progress uses the `better-english:grammar-academy:v1` key, with session
  and in-memory fallback. Scores from the earlier five-question quizzes are
  displayed separately from the expanded quiz. The reset button clears Academy
  progress. Writing drafts stay on the current page.
- The Study Abroad path currently points to Academy exercises through B2.
  Add approved PDFs and verified workbook purchase details when available.

For a syntax and whitespace check, run
`node --check grammar-academy/academy.js`,
`node --check grammar-academy/lessons.js`,
`node --check grammar-academy/expanded-material.js`, and `git diff --check`.
