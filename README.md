# kodekenwebportfolio

# John Kenneth Begornia | Portfolio Website

A minimalist, responsive personal portfolio built with plain HTML, CSS and JavaScript (no frameworks or build tools). It showcases my full-stack (MERN) projects, my tech stack and a contact form.

**Live site:** https://kenbeg26.github.io/kodekenwebportfolio/

<!-- Add a screenshot: ![Portfolio screenshot](screenshot.png) -->

## Features

- **Home:** introduction with an animated typing tagline, a Download CV button, quick facts and a profile photo (an initials fallback shows if the image is missing).
- **Projects:** project cards with description, tags, live demo and source code links. Cards can be filtered by tag, and the list is generated from a JavaScript array, so adding a project takes one line.
- **Tools:** my technologies grouped by category (Frontend, Backend, Database, Cloud, Workflow, Concepts).
- **Contact:** form with full name, email, contact number and message, with client-side validation and a hidden spam trap.
- **Dark / light theme:** follows the visitor's system setting and remembers their choice.
- **Responsive:** mobile-first layout with a collapsible navigation menu and a sticky navbar that highlights the current section.
- **Accessibility:** keyboard focus styles, alt text, ARIA labels and reduced-motion support.
- **Footer:** gray social icons (GitHub, LinkedIn, GitLab) that turn colored on hover.

## Tech Stack

| Area         | Technology                                                  |
| ------------ | ----------------------------------------------------------- |
| Markup       | HTML5                                                       |
| Styling      | CSS3 (Grid, Flexbox, custom properties)                     |
| Logic        | Vanilla JavaScript (ES6)                                    |
| Fonts        | Google Fonts (Bricolage Grotesque, DM Sans)                 |
| Contact form | Formspree (optional, falls back to the visitor's email app) |
| Hosting      | GitHub Pages                                                |

## Project Structure

```
.
├── index.html                      # page structure
├── index.css                       # styles and theme colors
├── index.js                        # content data, theme, filter, form logic
├── profile.jpg                     # profile photo (4:5 portrait)
├── John_kenneth_Begornia_CV.pdf    # CV linked from the Download CV button
└── README.md
```

## Run Locally

No installation needed.

1. Clone the repository:
   ```bash
   git clone https://github.com/kenbeg26/webportfolio.git
   cd webportfolio
   ```
2. Open `index.html` in your browser, or serve the folder with any static server (for example, the VS Code Live Server extension).

## Customize

- **Projects, tools and tagline:** edit the `PROJECTS`, `TOOLS` and `ROLES` arrays at the top of `index.js`.
- **Colors:** change the CSS variables at the top of `index.css` (`--accent` controls the amber accent, with separate values for dark mode).
- **Profile photo:** replace `profile.jpg` (a 4:5 portrait around 640×800 px works best).
- **CV:** replace the PDF and keep the filename, or update the `href` on the Download CV button in `index.html`.
- **Social links:** update the GitHub, LinkedIn and GitLab URLs in the footer of `index.html`.

## Contact Form Setup

1. Create a free form at [formspree.io](https://formspree.io) and copy its endpoint URL.
2. Paste it into `FORM_ENDPOINT` in `index.js`.

If `FORM_ENDPOINT` is empty, submitting the form opens the visitor's email app with the message pre-filled.

## Deployment

The site is deployed with GitHub Pages: push the files to the `main` branch, then in the repository go to **Settings > Pages**, choose the `main` branch and the root folder, and save.

## Author

**John Kenneth Begornia**, Junior Full-Stack Developer (MERN)

- Email: kenbegornia2@gmail.com
- GitHub: [@kenbeg26](https://github.com/kenbeg26)
- Portfolio: https://kenbeg26.github.io/webportfolio/
