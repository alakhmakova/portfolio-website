# Anastasiya Lakhmakova – Portfolio

My personal portfolio website. It shows who I am, my skills, my projects and certificates,
my education and experience, and how to contact me.

- **Live site:** https://portfolio-website-three-beta-53.vercel.app/
- **Repository:** https://github.com/alakhmakova/portfolio-website

![Home page on a desktop screen](docs/screenshots/home-desktop.png)

## Purpose and target audience

| | |
| --- | --- |
| **Purpose** | Present me as a backend and full-stack developer and show my projects in one place |
| **Target audience** | Recruiters and developers who are hiring a junior backend or full-stack developer |
| **What a visitor can do** | Read about me and my skills, open a page for every project with links to the code and the live demo, see my education and certificates, and send me a message |

## Pages and sections

- **Home** (`/`) – one page with these sections:
  - **Introduction** – name, professional title and a short introduction
  - **About me** – why I want to work in IT and what I bring to a team
  - **Skills** – technologies grouped by area
  - **Projects and Certificates** – a grid of cards with a filter: All, Projects, Certificates
  - **Education & Experience** – a timeline of my studies and jobs
  - **Contact** – a form that checks the fields and sends the message to me
- **Project page** (`/projects/:id`) – more about one project, with links to the code and the live demo:
  Spira, Pole Dance Easy Learning, CV Editor, ZoPlanner and C# Console Applications
- **Education page** (`/education`) – my programmes, what I learned there, and links to my diplomas
  and certificates, with a table of contents that stays visible while the page scrolls
- **Not found page** – shown for an address that does not exist

The header links (About, Skills, Projects, Experience, Contact) lead to the sections of the home page
from every page of the site. **My CV** opens my CV page in a new tab.

## Main features

- **Reusable components:** for example `SectionTitle` for every section heading and `WorkCard`
  for every card in the projects grid.
- **Data in separate files:** all texts about projects, skills, education and experience are
  in `src/data/`. The components only show this data, so a new project is one new object in a list.
- **Filter** in the projects grid that shows all cards, only projects or only certificates.
- **A project page for every project,** created from the project's `id` in the address.
- **Contact form** that checks that all fields are filled and that the e-mail has an `@`,
  shows an error message, and then sends the message to me through Formspree.
  While the message is being sent the button shows "Sending...", and after that a thank-you text is shown.
- **Responsive layout** for desktop, tablet and phone, with a menu button on small screens.

## Technologies

- **React 19** (components, props, state with `useState`, `useEffect`, lists with `map`,
  conditional rendering, a controlled form)
- **React Router** (`BrowserRouter`, `Routes`, `Route`, `Link`, `useParams`)
- **Vite** (development server and build)
- **HTML5** (semantic tags: `header`, `main`, `section`, `nav`, `footer`) and **CSS3**
  (Grid, Flexbox, media queries, custom properties, `position: sticky`), one CSS file per component
- **Formspree** for the messages from the contact form, called with `fetch`
- **Google Fonts:** Outfit
- **Oxlint** for checking the code
- **Vercel** for deployment

## Getting started

You need [Node.js](https://nodejs.org/en) (version 20.19 or newer).

```bash
git clone https://github.com/alakhmakova/portfolio-website.git
cd portfolio-website
npm install
```

Copy `.env.example` to `.env.local` and fill in the Formspree form id
(see [Contact form](#contact-form)). Then start the site:

```bash
npm run dev
```

Open the address that Vite prints, usually http://localhost:5173.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Builds the site into the `dist` folder |
| `npm run preview` | Opens the built site locally |
| `npm run lint` | Checks the code with Oxlint |

## Project structure

```text
public/
  images/          illustrations and screenshots of projects
src/
  components/      parts of the pages (Header, Hero, WorkCard ...)
  data/            texts of the site: skills, projects and certificates, journey, education
  pages/           HomePage, ProjectPage, EducationPage, NotFoundPage
  contactApi.js    sends a message from the contact form to Formspree
  App.jsx          header, routes and footer
  main.jsx         starts React and the router
  index.css        colors, fonts and global styles
docs/screenshots/  screenshots for this README
.env.example       the environment variables the site needs
vercel.json        sends every address to index.html, so that the routes work on Vercel
```

### How to add a project

Add a new object to `src/data/works.js`. The card appears in the projects grid,
and a project page is created automatically from its `id`.

## Contact form

The contact form sends every message to [Formspree](https://formspree.io), a service that receives
form submissions without a server of my own. Formspree e-mails each message to me and shows it in its dashboard.

How to set it up:

1. Create a free account on [formspree.io](https://formspree.io) and add a new form.
2. Copy the form id: the last part of the form endpoint `https://formspree.io/f/<form id>`.
3. Locally: put it into `.env.local` as `VITE_FORMSPREE_FORM_ID`.
4. On Vercel: add the same variable in **Settings → Environment Variables** and deploy again.

## Screenshots

| Page | Screenshot |
| --- | --- |
| Home page on a phone | ![Home page on a phone](docs/screenshots/home-phone.png) |
| Projects and certificates with the filter | ![Projects grid](docs/screenshots/work-desktop.png) |
| Project page | ![Spira project page](docs/screenshots/project-page-desktop.png) |
| Education page | ![Education page with a table of contents](docs/screenshots/education-page-desktop.png) |
| Not found page | ![Page not found](docs/screenshots/not-found-desktop.png) |

## Design

| Color | Hex | Used for |
| --- | --- | --- |
| Lime | `#e4f5b6` | page background, the My CV button |
| Cream | `#fdfbf3` | cards and sections |
| Navy | `#252c45` | text and main buttons |
| Gray | `#5c6275` | secondary text |

- **Font:** Outfit (weights 300, 400 and 500).
- **Cards** with rounded corners (12px) on a lime background, and pill-shaped buttons.
- **Projects grid** is a bento grid: the cards have different sizes, and on a phone they
  stand in one column.

## Assignment requirements

| Requirement | Where in the project |
| --- | --- |
| Home with name, title and introduction | `Hero` |
| About, Skills, Projects, Education/Experience, Contact | `About`, `Skills`, `Work`, `Journey`, `Contact` |
| Navigation and footer | `Header`, `Footer` |
| Components and reusable components | `src/components/`, `SectionTitle`, `WorkCard` |
| Props | `WorkCard` gets one project or certificate, `SectionTitle` gets its id, label and title |
| State | the filter in `Work`, the menu in `Header`, the form in `Contact` |
| Lists | every section shows its data from `src/data/` with `map` |
| Conditional rendering | filter results, the open menu, form errors, links only if a project has them, the not found page |
| React Router | `App.jsx`: `/`, `/projects/:id`, `/education` and a not found page |
| Responsive design | media queries in the component CSS files |
| Public GitHub repository and README | this repository |
| Deployed | Vercel, see the live site link above |

## Credits

- Illustrations: generated by me with Google Gemini.
- Font: [Outfit](https://fonts.google.com/specimen/Outfit), Google Fonts, SIL Open Font License.
