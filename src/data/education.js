// Education shown on the Education page, newest first.
// modules – the parts of a programme with their topics (optional)
// points  – what I learned, as a list (optional)
// summary – what I learned, as a short text (optional)
// courses – the courses of a programme with credits, grade and date (optional)
// image   – a picture of the certificate (optional)
// links   – documents and certificates that open in a new tab
const education = [
  {
    id: 'fullstack-dotnet',
    title: 'Full Stack C# .NET Web Development',
    school: 'Government-funded labour market training, Sweden',
    dates: 'Oct 2026 – Jul 2027',
    summary:
      'A programme of nine modules. Step by step it goes from the basics of C# to complete web applications with a database, an API, a React frontend and secure login, and ends with a capstone project.',
    modules: [
      {
        title: 'C# Introduction & Fundamentals',
        topics: ['C# basics', 'OOP concepts', 'Collections & LINQ', 'Exception handling'],
      },
      {
        title: 'Front-End',
        topics: ['HTML5, CSS3, JavaScript', 'Responsive design', 'Bootstrap / Tailwind CSS', 'UI/UX best practices'],
      },
      {
        title: 'Software Project Development Fundamentals',
        topics: ['SDLC overview', 'Agile methodology', 'Git & GitHub basics', 'Project planning'],
      },
      {
        title: 'DBMS & Relational Database',
        topics: ['SQL fundamentals', 'Database design', 'Normalization', 'Stored procedures'],
      },
      {
        title: 'ORM & Data Management in C# .NET',
        topics: ['Entity Framework Core', 'LINQ & lambda', 'CRUD operations', 'Migrations'],
      },
      {
        title: 'ASP.NET Core Web API',
        topics: ['RESTful API design', 'Controllers & routing', 'Model binding', 'Validation & responses'],
      },
      {
        title: 'ASP.NET Core MVC & React',
        topics: ['ASP.NET Core MVC', 'Razor views & layouts', 'React fundamentals', 'Integrating React with an API'],
      },
      {
        title: 'Identity, Authentication, Authorization & Security',
        topics: ['ASP.NET Core Identity', 'Authentication (JWT, cookies)', 'Authorization (roles & claims)', 'Security best practices'],
      },
      {
        title: 'Final (Capstone) Project',
        topics: ['End-to-end project', 'Apply all concepts', 'Testing & deployment', 'Portfolio ready'],
      },
    ],
    links: [
      {
        label: 'Certificate: Foundational C# with Microsoft (freeCodeCamp)',
        url: 'https://www.freecodecamp.org/certification/anastasiya_lakhmakova/foundational-c-sharp-with-microsoft',
      },
    ],
  },
  {
    id: 'jensen',
    title: 'Systems Developer with Test Focus',
    school: 'JENSEN Education (higher vocational school), Malmö',
    schoolUrl: 'https://www.jensenyh.se/utbildningar/systemutvecklare-med-testinriktning',
    dates: 'Aug 2024 – May 2026',
    points: [
      'Core understanding of OOP concepts; design, development and testing of Java-based applications',
      'Debugging, troubleshooting and resolving software issues',
      'Integrating Java applications with relational databases; solid SQL fundamentals',
      'Proficiency in Java frameworks: Spring Boot, Hibernate',
      'Web development skills including HTML, CSS and JavaScript',
      'Version control with Git and CI/CD pipelines using GitHub Actions',
      'Following the software development lifecycle within the Scrum framework',
      'Authentication & authorization; input validation (DDD); secure configuration and the Principle of Least Privilege',
      'Awareness of common security vulnerabilities: threats, risks and the OWASP Top 10',
    ],
    courses: [
      { name: 'Programming with Java, basic', credits: 40, grade: 'Pass with Distinction', date: '17 Oct 2024' },
      { name: 'Self-leadership, basic', credits: 5, grade: 'Pass with Distinction', date: '24 Oct 2024' },
      { name: 'Database Technology', credits: 25, grade: 'Pass with Distinction', date: '18 Nov 2024' },
      { name: 'Testing, basic', credits: 25, grade: 'Pass with Distinction', date: '30 Dec 2024' },
      { name: 'Self-leadership, advanced', credits: 5, grade: 'Pass with Distinction', date: '4 Mar 2025' },
      { name: 'Programming with Java, advanced', credits: 50, grade: 'Pass with Distinction', date: '27 Mar 2025' },
      { name: 'Web Application Development', credits: 35, grade: 'Pass with Distinction', date: '16 May 2025' },
      { name: 'Agile Systems Development and Cross-Disciplinary Project', credits: 40, grade: 'Pass with Distinction', date: '15 Sep 2025' },
      { name: 'Testing, advanced', credits: 25, grade: 'Pass with Distinction', date: '5 Nov 2025' },
      { name: 'Secure Systems Development', credits: 10, grade: 'Pass with Distinction', date: '23 Jan 2026' },
      { name: 'Internship 1', credits: 60, grade: 'Pass with Distinction', date: '5 Feb 2026' },
      { name: 'Degree Project', credits: 20, grade: 'Pass with Distinction', date: '18 May 2026' },
      { name: 'Internship 2', credits: 60, grade: 'Pass with Distinction', date: '18 May 2026' },
    ],
    links: [
      {
        label: 'Diploma (in Swedish)',
        url: 'https://github.com/alakhmakova/Educational_certificates/blob/main/Examensbevis%20Anastasiya%20Lakhmakova%20SYTEST24M.pdf',
      },
      {
        label: 'Diploma supplement (Europass, in English)',
        url: 'https://github.com/alakhmakova/Educational_certificates/blob/main/Europass%20engelska%20SYTEST24M.pdf',
      },
    ],
  },
  {
    id: 'software-testing',
    title: 'Software Testing',
    school: 'IT-Academy, Gomel, Belarus',
    dates: '2022 · 108 academic hours',
    summary:
      'A course in functional software testing: testing principles and ISTQB terms, requirements and test documentation, test design techniques (domain and pairwise testing, decision tables, state transition diagrams), test cases, defect reports and test reports. It also covered web, form, cross-browser and mobile testing, REST and SOAP API testing, performance testing with Apache JMeter, SQL basics, recording automated tests with Selenium IDE, continuous integration and Agile methodologies, and ended with a thesis defense.',
    image: '/images/certificate-software-testing.jpg',
    links: [
      {
        label: 'Certificate (PDF)',
        url: 'https://github.com/alakhmakova/Educational_certificates/blob/main/Functional%20Software%20Testing.pdf',
      },
      {
        label: 'Programme content (PDF)',
        url: 'https://github.com/alakhmakova/Educational_certificates/blob/main/Functional%20Software%20Testing.%20Program%20Content.pdf',
      },
    ],
  },
]

export default education
