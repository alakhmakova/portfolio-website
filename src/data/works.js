// Projects and certificates shown in the Work section.
// type  – 'project' or 'certificates'
// year  – optional for the certificates card
// size  – how big the card is in the grid: 'large', 'wide', 'tall', 'small' or 'full'
// color – background color of the card: 'lime', 'navy' or 'outline'
// textPosition – optional, 'top' puts the text at the top of the card and the screenshot under it
// image, github, repos, live, link – optional, leave them out if there is nothing to show
// repos – several GitHub repositories, when one card shows more than one project
// liveNote – optional text under the links, for example when the live app needs a sign-in
// link  – address of an outside page (for the certificates card)
// details – longer text for the project page (projects only)
// sections – instead of details: the text in two columns with a title each, for long descriptions
const works = [
  {
    id: 'spira',
    type: 'project',
    title: 'Spira',
    year: 'April 2025 – September 2026',
    description:
      'Full-stack app that helps people reach long-term goals with the GROW coaching model and an AI coach.',
    tags: ['Java', 'Spring Boot', 'GraphQL', 'PostgreSQL', 'React', 'TypeScript', 'Google Cloud Run'],
    size: 'large',
    color: 'navy',
    image: '/images/spira.jpg',
    github: 'https://github.com/alakhmakova/spira-mindscape',
    live: 'https://spira-952567559986.europe-west1.run.app/login',
    liveNote:
      'The live app needs a Google account to sign in. To look at Spira without signing in, clone the repository and run it locally as described in the README.',
    sections: [
      {
        title: 'What Spira does',
        text: [
          'Spira is a full-stack project that I designed and built entirely on my own. It helps people reach their goals with the GROW coaching model (Goal, Reality, Options, Will). Spira is not a task tracker: it is a place to work through a long-term goal in depth. For every goal the user describes what has already been done, which obstacles stand in the way, which options could lead to the goal and who or what can help along the way. Progress is measured with targets inside the goal, which come in three kinds: done or not done, a number to reach, and a checklist. The user also rates how confident they are right now that they will reach the goal, which shows how motivated they feel about it. Spira works in the browser on desktop and phone and as a native Android app.',
          'Every step of this analysis can be done by hand or together with AI, with the user’s own API key. The feature I find most interesting is the GROW coaching session with AI. The AI does not just chat like a general AI assistant: it is set up to work like a real coach and leads the user through a session that helps them understand their problem, find their own solution and set a goal for exactly this problem. As with a real coach, the session has a time limit, and the AI keeps the conversation on the problem instead of letting it drift. In the Resources section the user collects notes, links and files that help with the goal, and the AI can read them and write new notes. The AI can also work with all the data of a goal: the user brainstorms in the chat, and the AI saves the result as the structured parts that the GROW model needs. Nothing changes until the user approves the AI’s proposal.',
        ],
      },
      {
        title: 'How it is built',
        text: [
          'The backend is written in Java 17 with Spring Boot 3.5. It is split into domain packages (goals, targets, resources, upcoming events, AI, push notifications), each with JPA entities, Spring Data repositories and services, and every query is limited to the data of the signed-in user. The main API is GraphQL (Spring for GraphQL), so the goal page gets the goal and all its lists in one request. REST endpoints are used where GraphQL does not fit: sign-in, AI answers streamed with Server-Sent Events, reminders and push notifications, and export of notes to Google Docs. The PostgreSQL schema is versioned with 27 Flyway migrations. For the AI features the user brings their own API key, which is stored encrypted, and the AI uses tool calling to read the goal and propose changes to it. Users sign in with Google through OAuth2 on the web and with verified Google ID tokens in the Android app. An earlier version of Spira, in another repository, used REST and MongoDB; in this version I moved to GraphQL and PostgreSQL.',
          'The web frontend is a React 19 single-page app in TypeScript, built with Vite. Pages are file-based routes in TanStack Router. The app state lives in a Zustand store that updates the screen at once and saves the change to the GraphQL API in the background (optimistic updates). The interface is built with Tailwind CSS and Radix UI and has a rich text editor for notes (TipTap), drag-and-drop reordering, a calendar and a service worker for push notifications. The Android app is written in Kotlin with Jetpack Compose and uses the same GraphQL API through Apollo Kotlin.',
          'Tests run on several levels: JUnit 5, Spring Boot Test and Spring GraphQL Test for the backend, Vitest with React Testing Library for the frontend, Playwright for end-to-end tests in the browser (with accessibility checks by axe), pytest for end-to-end tests against the API, and Robolectric and Compose UI tests for Android. Coverage is measured with JaCoCo, and the results are collected in an Allure report. A GitHub Actions pipeline runs everything on every push and every night, scans the code for leaked secrets (gitleaks) and the dependencies for vulnerabilities (npm audit and Trivy), and deploys to Google Cloud Run only when everything is green. It signs in to Google Cloud without stored keys, through Workload Identity Federation. When the scan found critical CVEs, I upgraded Spring Boot to fix them.',
        ],
      },
    ],
  },
  {
    id: 'pole-dance',
    type: 'project',
    title: 'Pole Dance Easy Learning',
    year: 'November 2026',
    description: 'Online pole dance lessons: a catalog of elements with search and progress.',
    tags: ['React', 'React Router', 'CSS', 'Vercel'],
    size: 'large',
    color: 'lime',
    image: '/images/pole-dance.jpg',
    github: 'https://github.com/alakhmakova/pole-dance-easy-learning',
    live: 'https://pole-dance-easy-learning.vercel.app',
    details: [
      'An online pole dance school where adults learn pole elements at their own pace. The catalog groups the elements by category and difficulty, and the user can search them by name and filter them by level. Every element has its own page with a picture, a description and the official IPSF criteria, and a "Mastered" button lets the user mark the elements they have learned and follow their progress in every category.',
      'The goal of the project was to learn the basics of React. I focused on the key React concepts: splitting the site into reusable components, passing data and functions with props, keeping the search text, the chosen level and the user’s progress in state, handling events, loading data with useEffect and fetch (with loading, error and empty states) and moving between pages with React Router.',
    ],
  },
  {
    id: 'cv-editor',
    type: 'project',
    title: 'CV Editor',
    year: '2026',
    description: 'Edit a CV right on the page, save several versions and print it.',
    tags: ['JavaScript', 'HTML', 'CSS', 'localStorage'],
    size: 'large',
    color: 'lime',
    image: '/images/cv-editor.jpg',
    github: 'https://github.com/alakhmakova/cv-page',
    live: 'https://alakhmakova.github.io/cv-page/',
    details: [
      'A CV page that the user can edit directly in the browser. Sections can be added, hidden and moved, and several CVs are saved in localStorage.',
      'The project is written in plain JavaScript with ES modules, without any framework.',
    ],
  },
  {
    id: 'zoplanner',
    type: 'project',
    title: 'ZoPlanner',
    year: 'Autumn 2025',
    description:
      'Internship team project: an internal tool for ZoCom that plans the schedules and assignments of the teachers it places at schools.',
    tags: ['Java', 'Spring Boot', 'C# / .NET', 'PostgreSQL', 'React', 'Docker Compose', 'GitHub Actions'],
    size: 'tall',
    color: 'navy',
    image: '/images/zoplanner.jpg',
    repos: [
      { name: 'zoplanner-api', url: 'https://github.com/zocom-utveckling/zoplanner-api' },
      { name: 'zoplanner-service', url: 'https://github.com/zocom-utveckling/zoplanner-service' },
      { name: 'zoplanner-frontend', url: 'https://github.com/zocom-utveckling/zoplanner-frontend' },
    ],
    sections: [
      {
        title: 'The project',
        text: [
          'ZoPlanner is an internal web application for ZoCom, an IT consulting and education company based in Stockholm. ZoCom’s consultants are teachers: schools do not hire them directly but through ZoCom. ZoPlanner replaces a planning spreadsheet in Excel and brings the whole planning into one place. Managers register the schools with their classes and courses, plan a course by choosing the dates, weekdays and hours, see which teachers are free, assign a teacher and publish the schedule, which can also be exported as a PDF. Teachers see their lessons in a personal calendar together with their own activities, can ask for changes, and get messages and notifications. A user can be a manager, a teacher or both.',
          'Several teams built the application from scratch in Scrum with two-week sprints: sprint planning, daily stand-ups, backlog refinement with the product owner, sprint demos and retrospectives. At the sprint demos I explained our technical solutions in a simple way to the customer and the future users.',
          'During development I found that the data model could not handle users with several roles, for example a person who is both a teacher and a manager. Nobody else in the team had noticed it. I suggested clarifying the requirement with the product owner right away, and the database schema was redesigned while the change was still small, which saved the other teams from problems later.',
        ],
      },
      {
        title: 'My part and what I learned',
        text: [
          'The application runs as several containers: a PostgreSQL database, a REST API in Java with Spring Boot, a service in .NET/C# with the business logic and a React interface.',
          'I started the Spring Boot API: I created the project, set up the connection to PostgreSQL and built the Customer domain for the schools, with the entity, the repository, the service, DTOs, the REST controller and error handling, covered by unit and integration tests. I also set up springdoc-openapi, which generates an OpenAPI specification from the REST endpoints and shows it in Swagger UI, and described the fields with @Schema annotations, so every team could read and try the API.',
          '.NET and C# were completely new to me. In the .NET service I built the connection to the Java API, an HTTP client that calls the Spring Boot endpoints, added CRUD endpoints for users, customers and sessions, and wrote a Dockerfile for the service. My supervisor wrote that I solved my tasks quickly and confidently.',
          'I connected the containers in one Docker Compose network and wrote a CI workflow in GitHub Actions that builds the API, runs the tests against a PostgreSQL database and publishes a Docker image when they pass. We worked with Git Flow and code review of every pull request. I also wrote much of the documentation: how to start the system with Docker, how to set up the database and the CI/CD guide. My supervisor described the documentation as exemplary.',
        ],
      },
    ],
  },
  {
    id: 'csharp-console',
    type: 'project',
    title: 'C# Console Applications',
    year: 'October 2026',
    description: 'Two console apps: MoneyTracker for personal finances and Asset Tracking for company equipment.',
    tags: ['C#', '.NET', 'LINQ', 'JSON', 'xUnit'],
    size: 'tall',
    color: 'outline',
    textPosition: 'top',
    image: '/images/console.jpg',
    repos: [
      { name: 'Asset Tracking', url: 'https://github.com/alakhmakova/AssetTrackingSystem' },
      { name: 'MoneyTracker', url: 'https://github.com/alakhmakova/MoneyTracker' },
    ],
    details: [
      'Two console applications in C# and .NET that I built as course assignments. They are small, but each of them taught me something different.',
      'Asset Tracking keeps track of a company’s computers and phones in different offices. It shows every price in the local currency of the office, with live exchange rates from the European Central Bank, and marks assets that are close to the end of their life in yellow or red. With this project I learned object-oriented programming in C# (abstract classes, inheritance and polymorphism), sorting with LINQ, date calculations, saving data to a JSON file and calling a web API. I also learned to write unit tests with xUnit: the models, the services and the currency converter are covered by tests.',
      'MoneyTracker keeps track of personal income and expenses: the user can add, edit, sort and delete transactions, group expenses into categories and see the balance and statistics for any period. Here my focus was on the structure of the code: separation of concerns, so that every class has one job (models, services, data storage and user interface), and passing objects to each other through constructors (dependency injection). I also practised inheritance with different behaviour in Income and Expense, filtering and totals with LINQ, and input validation with custom exceptions. This project has no unit tests.',
    ],
  },
  {
    id: 'certificates',
    type: 'certificates',
    title: 'Educational Certificates',
    description: 'All my certificates from courses and education, collected on GitHub.',
    tags: ['GitHub'],
    size: 'full',
    color: 'navy',
    link: 'https://github.com/alakhmakova/Educational_certificates',
  },
]

export default works
