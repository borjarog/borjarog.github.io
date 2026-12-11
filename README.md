# borjarog.github.io

Personal portfolio of Borja Rodrigo Garrido, Data Science graduate (UPV, 2026): <https://borjarog.github.io>

A static single page (HTML, CSS and a few lines of JavaScript), with no build step or external dependencies. It is served by GitHub Pages (`.nojekyll` turns Jekyll off).

- `index.html`: all the content, in English, Spanish and Valencian (`data-l="en"` / `"es"` / `"va"`). The language is detected from the browser, can be switched with the EN/ES/VA buttons, and can be forced with `?lang=es` or `?lang=va`. The Valencian version links to the Spanish CV.
- `assets/css/style.css`: styles, with light and dark mode (follows the system setting unless the visitor picks one with the toggle).
- `assets/js/main.js`: language switch and light/dark toggle.
- `assets/img/`: photo, logos and project images (taken from each project's own figures).
- `cv/`: CV in PDF, in English and Spanish.
