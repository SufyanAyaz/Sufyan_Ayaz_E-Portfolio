export const me = {
  email: 'sufyan.raja263@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sufyan-ayaz-12064822a',
  github: 'https://github.com/SufyanAyaz',
  resume: '/Sufyan-Ayaz-Resume.pdf',
}

// Home page: "Who are you looking for?"
export const roles = [
  ['Programmer analyst', 'I find out what people need, then build it. At the airport, I gathered requirements from teams like finance, communications, and grounds and parking, and turned them into features and fixes. On my capstone, I did the same for a client and built the whole backend.'],
  ['Software developer', 'I built the entire backend of a system that a repair company uses today, in Node.js and Express. Before that, I built the first version of an expense app in C# and ASP.NET at the airport. It launched after I left.'],
  ['Systems analyst', 'My capstone client had used the same system since 2005. I turned their updated workflow into requirements that my team could build from, then walked them through our design decisions. At the airport, I connected a new app to Oracle ERP through MuleSoft APIs.'],
  ['Data analyst', 'I know what sits behind the numbers. I oversaw the move of 15 tables and thousands of records from Microsoft Access to MySQL, and wrote the SQL and validation rules that keep the data accurate. At the airport, I formatted parking and flight data in Excel and turned it into Power BI charts for reporting.'],
  ['IT analyst', 'I spent over a year on the airport’s corporate IT team. I resolved ServiceNow tickets for user access, websites and SaaS tools, and built website widgets so the communications team could update content without waiting on IT.'],
]

// The wording here follows Sufyan's LinkedIn profile. Change both together.
export const jobs = [
  {
    name: 'Al Nasera Electronics',
    title: 'Team Lead & Backend Developer',
    when: 'University capstone, September 2025 to May 2026',
    lead: 'I led a six-person team that replaced a repair company’s 2005 job management system with a secure web app. Their staff use it today.',
    points: [
      'Developed the entire backend in Node.js and Express, including APIs, security, and connections to the React frontend and MySQL database.',
      'Reduced the time to update a job record to near-instant by replacing overlapping records with a normalized data model.',
      'Oversaw the migration of 15 tables and thousands of records from Microsoft Access to MySQL, verified through record reviews and spot checks.',
      'Wrote SQL queries, stored procedures and validation rules to keep job data accurate and consistent.',
      'Translated the client’s updated workflow into system requirements, and presented progress and design decisions to non-technical stakeholders.',
      'Set up role-based access, so staff can see and edit only the work for their role.',
      'Tested the system through unit, integration, end-to-end and user acceptance testing, fixing data, access and workflow issues along the way.',
    ],
  },
  {
    name: 'The Calgary Airport Authority',
    title: 'IT Corporate Services Co-op',
    when: 'May 2024 to June 2025',
    lead: 'I built the first version of an expense app that lets workers claim safety boots and gear without going into Oracle directly. It launched after I left.',
    flow: [
      ['Worker', 'Submits a claim for boots or gear'],
      ['C#/ASP.NET app', 'Handles sign-in and the claim'],
      ['MuleSoft APIs', 'Pass data between the app and Oracle'],
      ['Oracle ERP', 'Holds the expense data'],
    ],
    points: [
      'Gathered requirements from various teams, including finance, communications, airport operations, airport experience, and grounds and parking, and turned them into features and fixes.',
      'Participated in three rounds of user acceptance testing with multiple testers, refining the expense app based on their feedback.',
      'Integrated MuleSoft APIs with Oracle ERP and validated transaction data, keeping expense processing and reporting accurate.',
      'Extracted parking and flight data, formatted it in Excel, and built graphs and charts in Power BI for reporting.',
      'Secured the app with Azure Active Directory sign-in and role-based access.',
      'Resolved ServiceNow tickets across user access, corporate websites and SaaS tools, following ITIL-aligned incident and change management.',
      'Created job board and news widgets in DNN CMS, so communications staff could update site content without waiting on IT.',
      'Mentored interns directly, and wrote technical and user documentation that was later used to train interns and new hires.',
    ],
  },
]

const YYC = ['experience', 'See my experience']
const PR = ['projects', 'See my projects']

export const skills = [
  ['SQL', 'I wrote the queries, stored procedures and validation rules that keep Al Nasera’s job data accurate.', YYC],
  ['C#', 'I used C# at the airport to build the first version of an expense app.', YYC],
  ['Requirements gathering', 'I gathered requirements from five airport teams and from my capstone client, then turned them into features.', YYC],
  ['ASP.NET', 'The airport’s expense app is built on ASP.NET, with an Oracle backend.', YYC],
  ['Node.js', 'I built the entire Al Nasera backend in Node.js and Express.', YYC],
  ['React', 'I built the frontends of my notes app and AI writing app in React.', PR],
  ['REST APIs', 'I built the APIs that connect Al Nasera’s React frontend to its database.', YYC],
  ['MySQL', 'Al Nasera’s live system runs on MySQL, and so do three of my projects.', YYC],
  ['Oracle ERP', 'I connected the airport’s expense app to Oracle ERP and validated the transaction data.', YYC],
  ['User acceptance testing', 'I took part in three rounds of testing on the expense app and refined it based on the feedback.', YYC],
  ['Data migration', 'I oversaw the move of 15 tables from Microsoft Access to MySQL. We verified it with record reviews and spot checks.', YYC],
  ['Data modeling', 'I led the team that replaced Al Nasera’s overlapping records with a normalized data model.', YYC],
  ['Power BI', 'I turned the airport’s parking and flight data into graphs and charts for reporting. I’ve also completed a course covering dashboards, data models and DAX.', YYC],
  ['Excel', 'I formatted parking and flight data in Excel at the airport, ready for Power BI. I’ve also completed a course on data analysis with pivot tables.', YYC],
  ['Python', 'I used Python for the cloud functions in two apps and for my museum database application.', PR],
  ['Java', 'I used Java for my airline reservation system and my staff scheduler.', PR],
  ['Documentation', 'I wrote technical and user guides at the airport that were later used to train interns and new hires.', YYC],
  ['Stakeholder communication', 'I presented progress and design decisions to people without a technical background.', YYC],
  ['Azure AD', 'I used Azure Active Directory for sign-in on the airport’s expense app.', YYC],
  ['MuleSoft', 'I used MuleSoft APIs to connect the expense app to Oracle ERP.', YYC],
  ['AWS', 'Two of my apps run on AWS Lambda and DynamoDB.', PR],
  ['Terraform', 'I used Terraform to define the cloud setup for two of my apps as code.', PR],
  ['ServiceNow', 'I resolved tickets for user access, corporate websites and SaaS tools.', YYC],
]
export const also = 'TypeScript, C/C++, HTML, CSS, Git, Jira, DNN CMS, SharePoint, Databricks, Netlify and Vercel'

// Wording follows LinkedIn. Diagrams were checked against each project's code.
export const projects = [
  {
    name: 'Airline Reservation System: Analysis, Design and Build',
    text: 'A reservation system for a single airline, designed and built with a team.',
    points: [
      'Oversaw the design phase, producing use-case, activity, sequence, state transition and domain diagrams.',
      'Mapped separate functions and interfaces for five user groups: guests, registered users, agents, airline staff and administrators.',
      'Wrote the application in Java and the SQL scripts for its MySQL database.',
    ],
    tools: ['Java', 'MySQL', 'UML', 'MVC'],
    tags: ['Java', 'SQL'],
    repo: 'https://github.com/SufyanAyaz/Airline-Reservation-System',
    flow: [
      ['Five user groups', 'Guests, registered users, agents, airline staff and administrators'],
      ['Java application', 'Gives each group its own screens and functions'],
      ['MySQL database', 'Stores flights, aircraft, crew, users and tickets'],
    ],
  },
  {
    name: 'Serverless Notes App',
    text: 'A Notion-inspired app. Sign in with Google and your notes follow you to any device.',
    points: [
      'Built the React frontend and connected it to Python functions on AWS Lambda.',
      'Stored and retrieved notes in DynamoDB, with activity logged in CloudWatch.',
      'Defined the cloud infrastructure as code in Terraform and deployed the frontend on Netlify.',
    ],
    tools: ['React', 'Python', 'AWS Lambda', 'DynamoDB', 'CloudWatch', 'Terraform'],
    tags: ['React', 'Python', 'AWS'],
    flow: [
      ['React frontend', 'Signs you in with Google and shows your notes'],
      ['Python on AWS Lambda', 'Saves and retrieves notes, with logs in CloudWatch'],
      ['DynamoDB', 'Stores the notes'],
    ],
  },
  {
    name: 'AI Writing and Narration App',
    text: 'A full-stack web app that writes an obituary with AI and reads it aloud with Amazon Polly.',
    points: [
      'Integrated ChatGPT into AWS Lambda functions to generate the text, and Amazon Polly to turn it into speech.',
      'Stored records in DynamoDB and built the interface in React.',
      'Structured the code so that changing one prompt adapts the app to a different type of content.',
    ],
    tools: ['React', 'Python', 'AWS Lambda', 'DynamoDB', 'Terraform', 'ChatGPT'],
    tags: ['React', 'Python', 'AWS'],
    repo: 'https://github.com/SufyanAyaz/The_Last_Show_Project',
    flow: [
      ['React frontend', 'Collects a name, dates and a photo'],
      ['Python on AWS Lambda', 'Runs the steps below'],
      ['ChatGPT', 'Writes the obituary'],
      ['Amazon Polly', 'Turns the text into speech'],
      ['DynamoDB', 'Stores the finished record'],
    ],
  },
  {
    name: 'Art Museum Database',
    text: 'A relational database and Python application for managing events and artifacts, built from a written business scenario.',
    points: [
      'Designed the normalized tables, wrote the SQL to create them, and ran queries to test them.',
      'Gave administrators, data entry staff and end users different levels of access.',
    ],
    tools: ['Python', 'MySQL'],
    tags: ['Python', 'SQL'],
    repo: 'https://github.com/SufyanAyaz/Art_Museum_DB',
    flow: [
      ['Choose a role', 'Administrator, data entry or end user'],
      ['Python application', 'Opens the menu for that role'],
      ['MySQL database', 'Stores the museum’s records in normalized tables'],
    ],
  },
  {
    name: 'Wildlife Rescue Scheduler',
    text: 'Creates a staff schedule for a wildlife rescue center at the press of a button. Built in Java by a team of four.',
    points: [
      'Implemented the algorithm that reads tasks from a MySQL database and generates the schedule.',
      'Tested application components with JUnit.',
    ],
    tools: ['Java', 'MySQL', 'JUnit'],
    tags: ['Java', 'SQL'],
    repo: 'https://github.com/SufyanAyaz/Animal_Schedule_Generator_Project',
    flow: [
      ['MySQL database', 'Holds the animals, tasks and treatments'],
      ['Java scheduling algorithm', 'Places each task and flags hours that need a backup volunteer'],
      ['Staff schedule', 'Shows what to do and when'],
    ],
  },
]

export const courses = [
  ['Databricks Bootcamp for Data Analysts', 'Udemy', 'November 2026'],
  ['Microsoft Excel: Data Analysis with Excel Pivot Tables', 'Udemy', 'August 2026'],
  ['SharePoint Online 2026: Modern Sites & Portals Guide', 'Udemy', 'August 2026'],
  ['Introduction to Cybersecurity', 'Cisco', 'August 2026'],
  ['Microsoft Power BI Desktop for Business Intelligence', 'Udemy', 'June 2026'],
  ['The Web Developer Bootcamp 2022', 'Udemy', 'August 2022'],
]
