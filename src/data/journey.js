// Education and work experience, newest first.
// type – 'work', 'internship' or 'education'
// place – optional, leave it out if there is nothing to show
// project – optional, the id of a project in works.js: the card gets a link to its page
const journey = [
  {
    id: 1,
    type: 'education',
    dates: 'Oct 2026 – Jul 2027',
    title: 'Full Stack C# .NET Web Development with AI-powered development',
    place: 'Government-funded labour market training, Sweden',
    description:
      'C# and object-oriented programming in the .NET ecosystem. Front-end with HTML, CSS, JavaScript and React, with sites deployed to GitHub Pages and Vercel. Software project development with the SDLC, Agile and Scrum, Git and GitHub. Relational databases: database design, normalization, SQL and stored procedures, and data access with Entity Framework Core (LINQ, CRUD, migrations) on SQL Server. Backend with ASP.NET Core: RESTful Web APIs with controllers, routing, model binding and validation, and MVC with Razor views connected to a React front-end. Authentication and authorization with ASP.NET Core Identity, JWT, roles and claims, and security best practices.',
  },
  {
    id: 2,
    type: 'internship',
    dates: 'Spring 2026',
    title: 'QA / Test Engineer',
    place: 'Squidler, Malmö',
    description:
      'A startup that builds an AI-driven platform for autonomous testing of web applications, connected to AI coding agents through an MCP server. Here I learned to find my way in a complex system without requirement documents: I mapped the platform through exploratory testing and conversations with the developers, and got to know a stack that was new to me, with Kotlin and Ktor, GraphQL, Google Cloud and the Model Context Protocol. GraphQL and Cloud Run later became part of my own project Spira. I learned that a bug report only matters when the bug gets fixed: when the developers did not read my reports in GitHub Projects, I started bringing the findings to the daily stand-ups and agreeing on priorities with the team, and the bugs were fixed. In an experiment where the AI agent Replit built the same application with and without Squidler, I learned how AI agents build software and where they fail. I tested the results against acceptance criteria and wrote most of a whitepaper with about ten proposals for improving Squidler’s MCP server. I also learned accessibility testing against WCAG 2.1 and taught a fellow intern the basics of testing.',
  },
  {
    id: 3,
    type: 'internship',
    dates: 'Autumn 2025',
    title: 'Backend Developer',
    place: 'ZoCom, Stockholm',
    project: 'zoplanner',
    description:
      'My first experience of building a real product for a real customer, together with several teams. I learned how a system made of several services fits together, from the database and the APIs to the containers that run them, and I learned .NET and C# from scratch quickly enough to deliver working code in them. Working in Scrum with a product owner taught me to clarify requirements early and to explain technical solutions in simple words at sprint demos. With Git Flow and code review of every pull request I learned to write code that other developers read and build on, and writing the documentation and the CI pipeline showed me how much clear setup instructions and automated checks help a whole team.',
  },
  {
    id: 4,
    type: 'education',
    dates: 'Aug 2024 – May 2026',
    title: 'System Developer with focus on testing',
    place: 'JENSEN Education (higher vocational education), Malmö',
    description:
      'A two-year programme of 400 credits at EQF level 6. Java and object-oriented programming, Spring Boot and Hibernate, databases and SQL, web development with HTML, CSS and JavaScript, Git and CI/CD with GitHub Actions, software testing (basic and advanced), agile development in Scrum, and secure system development: authentication and authorization, input validation, the principle of least privilege and the OWASP Top 10. Two internships and a degree project. Pass with Distinction in all 13 courses.',
  },
  {
    id: 5,
    type: 'work',
    dates: 'Oct 2023 – Mar 2025',
    title: 'Administrator and Studio Manager',
    place: 'Ariel Pole Studio, Malmö',
    description:
      'Ran the administration of a pole dance and fitness studio: the course offer, the contact with teachers, customers and the owner, and the finances. Before every course period I set up the booking system Agendo with the new schedule, courses and teachers, so that customers could book and pay for classes online, and I helped customers who had problems with it. I handled payroll, tax payments and invoicing in Fortnox and updated the studio’s WordPress website.',
  },
  {
    id: 6,
    type: 'work',
    dates: 'Jul 2022 – Oct 2023',
    title: 'Software Tester',
    place: 'Quality Lab, Belarus (remote)',
    description:
      'Quality Lab provides outsourced software testing. As a QA consultant I was responsible for the quality of a customer’s e-commerce platform: I planned and ran functional, exploratory and regression testing and API tests in Postman, wrote test cases, checklists and test reports based on the requirements in Confluence, and reported bugs in Jira. On my own initiative I updated outdated requirements and test cases together with the customer’s business analyst, with a focus on the most used user flows, which cut every regression round from 5 to 3 working days. I also introduced more frequent check-ins with the customer and supported a new colleague through onboarding.',
  },
  {
    id: 7,
    type: 'education',
    dates: '2022',
    title: 'Software Testing',
    place: 'IT-Academy, Gomel, Belarus',
    description:
      'A 108-hour course in functional software testing: ISTQB terms, requirements and test documentation, test design techniques, test cases, defect reports and test reports, web, mobile and API testing (REST and SOAP), performance testing with Apache JMeter, SQL basics, automated tests with Selenium IDE, continuous integration and Agile. It ended with a thesis defense.',
  },
]

export default journey
