# QA Log: Velasquez, Melvin Jr. R.

## Test Matrix
Legend: PASS, FAIL (bug ID), or FIXED (bug ID, retested)

| Page | HTML valid | 1280 px | 768 px | 375 px | 320 px | Keyboard + skip link | Second browser: Firefox |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| index.html | FIXED (B03) | PASS | PASS | PASS | PASS | PASS | PASS |
| about.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| projects.html | FIXED (B03, B04) | PASS | PASS | PASS | PASS | PASS | PASS |
| domains.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |
| reflections.html | FIXED (B01, B02) | PASS | PASS | PASS | PASS | PASS | PASS |
| contacts.html | PASS | PASS | PASS | PASS | PASS | PASS | PASS |

CSS validator (style.css): PASS
Lighthouse Accessibility (live home page): PASS

## Bug Log

| Bug ID | Page and Width | What Happened | Cause | Fix | Commit |
| :---: | :--- | :--- | :--- | :--- | :--- |
| B01 | reflections.html, all widths | Validator warned "Section lacks heading" on `#digital-citizenship` and `#growth` | Each `<section>` only wrapped an `<article>`, so the `<h3>` belonged to the article, not the section | Removed the `<section>` wrappers and moved the ids onto the `<article>` elements | |
| B02 | reflections.html, all widths | Validator errors: stray `</section>` and stray `</div>` end tags | While removing the sections, the wrong closing tags were deleted, closing the wrapper `<div>` early | Removed the extra `</div>` after the first article and the leftover `</section>` | |
| B03 | index.html, projects.html (nav), all widths | Validator error: element `a` not allowed as child of `ul` | Home link was not wrapped in an `<li>` | Wrapped the Home link in `<li>` | |
| B04 | projects.html, all widths | Validator warned "Section lacks heading" on `.project-grid` | `<section>` was used as a layout wrapper with no heading | Changed `<section class="project-grid">` to `<div class="project-grid">` | |
| B05 | reflections.html, nav | Nav markup different from the other pages (no `<ul>`, uses `onclick="toggleMenu()"` and `id="menu"`), so menu styling and toggle may not match | Nav was not updated when the other pages switched to the `<ul class="navmenu">` version | Replaced it with the same `<ul class="navmenu">` nav used on the other pages, with Reflections marked `class="active" aria-current="page"` | |