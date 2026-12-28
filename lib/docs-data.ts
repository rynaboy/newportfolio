export type LocalizedText = string | { en: string; km: string }

export interface DocChapter {
  title: LocalizedText
  subtitle: LocalizedText
  driveUrl: string
}

export interface DocMajor {
  slug: string
  title: {
    en: string
    km: string
  }
  shortTitle: string
  description: {
    en: string
    km: string
  }
  level: {
    en: string
    km: string
  }
  gradient: string
  badgeColor: string
  chapters: DocChapter[]
}

export const docMajors: DocMajor[] = [
  {
    slug: "fundamental-web-dev",
    title: {
      en: "Fundamental Web Dev",
      km: "មូលដ្ឋានគ្រឹះអភិវឌ្ឍន៍វេបសាយ",
    },
    shortTitle: "Fundamental Web Dev",
    description: {
      en: "Core building blocks of the web: Semantic HTML5, modern CSS3 layouts, JavaScript ES6+, and Git version control.",
      km: "មូលដ្ឋានគ្រឹះសំខាន់ៗនៃវេបសាយ៖ HTML5, CSS3, JavaScript (ES6+) និងការគ្រប់គ្រងកូដជាមួយ Git។",
    },
    level: {
      en: "Foundation",
      km: "កម្រិតមូលដ្ឋាន",
    },
    gradient: "from-purple-600 to-pink-600",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    chapters: [
      { title: { en: "Chapter 1", km: "ជំពូកទី ១" }, subtitle: { en: "Introduction to Web & HTML5", km: "សេចក្តីផ្តើមអំពីវេបសាយ និង HTML5" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1jlj7nAnMhh2oeRXq41DyV7_t2aEo7KRD/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 2", km: "ជំពូកទី ២" }, subtitle: { en: "HTML Content Element", km: "HTML Content Element" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1QHcta3q85qil66yJBKrujhDBVAMmRWzz/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 3", km: "ជំពូកទី ៣" }, subtitle: { en: "HTML Content Element Advance", km: "HTML Content Element Advance" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1u0Bl5eV1y6jiEQ25UpDT9OxQTjK6oVlb/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 4", km: "ជំពូកទី ៤" }, subtitle: { en: "CSS and Styling", km: "CSS and Styling" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1LqyssNzIysYpwpH-rNv1WsP9g5kPqqO_/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 5", km: "ជំពូកទី ៥" }, subtitle: { en: "CSS Typography and Color", km: "CSS Typography and Color" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1ndwNiZ0sjvWgOFERyngTnBqXF1GRb1Oy/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 6", km: "ជំពូកទី ៦" }, subtitle: { en: "CSS Box Model", km: "CSS Box Model" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1fkSQU38vH3y_r-L23QbLWZHT-xiedyzo/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 7", km: "ជំពូកទី ៧" }, subtitle: { en: "Layout Flexbox", km: "Layout Flexbox" }, driveUrl: `<iframe src="https://drive.google.com/file/d/1yAklxQljTlV4UiaLFKwMeCiy0ECbww0t/preview" width="640" height="480"></iframe>` },
      { title: { en: "Chapter 8", km: "ជំពូកទី ៨" }, subtitle: { en: "", km: "" }, driveUrl: "" },
      { title: { en: "Chapter 9", km: "ជំពូកទី ៩" }, subtitle: { en: "", km: "" }, driveUrl: "" },
      { title: { en: "Chapter 10", km: "ជំពូកទី ១០" }, subtitle: { en: "", km: "" }, driveUrl: "" },
      { title: { en: "Chapter 11", km: "ជំពូកទី ១១" }, subtitle: { en: "", km: "" }, driveUrl: "" },
      { title: { en: "Chapter 12", km: "ជំពូកទី ១២" }, subtitle: { en: "", km: "" }, driveUrl: "" },
    ],
  },
  {
    slug: "modern-frontend-web",
    title: {
      en: "Modern Frontend Web",
      km: "ការអភិវឌ្ឍន៍ Frontend ទំនើប",
    },
    shortTitle: "ModernFrontendWeb",
    description: {
      en: "Production-grade React, Next.js App Router, TypeScript, and Tailwind CSS patterns for fast, accessible web apps.",
      km: "បច្ចេកវិទ្យា Frontend ទំនើបៗរួមមាន React, Next.js App Router, TypeScript និង Tailwind CSS។",
    },
    level: {
      en: "Intermediate",
      km: "កម្រិតមធ្យម",
    },
    gradient: "from-purple-600 to-pink-600",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    chapters: [
      { title: { en: "Chapter 1", km: "ជំពូកទី ១" }, subtitle: { en: "Modern Frontend & React Intro", km: "សេចក្តីផ្តើម React និង Frontend ទំនើប" }, driveUrl: "" },
      { title: { en: "Chapter 2", km: "ជំពូកទី ២" }, subtitle: { en: "JSX, Components & Props", km: "JSX, Components និង Props" }, driveUrl: "" },
      { title: { en: "Chapter 3", km: "ជំពូកទី ៣" }, subtitle: { en: "State Management & Hooks", km: "ការគ្រប់គ្រង State និង React Hooks" }, driveUrl: "" },
      { title: { en: "Chapter 4", km: "ជំពូកទី ៤" }, subtitle: { en: "TypeScript for React", km: "TypeScript សម្រាប់ React" }, driveUrl: "" },
      { title: { en: "Chapter 5", km: "ជំពូកទី ៥" }, subtitle: { en: "Tailwind CSS & UI Components", km: "Tailwind CSS និង UI Components" }, driveUrl: "" },
      { title: { en: "Chapter 6", km: "ជំពូកទី ៦" }, subtitle: { en: "Next.js App Router & Routing", km: "Next.js App Router និង Routing" }, driveUrl: "" },
      { title: { en: "Chapter 7", km: "ជំពូកទី ៧" }, subtitle: { en: "Server vs Client Components", km: "Server និង Client Components" }, driveUrl: "" },
      { title: { en: "Chapter 8", km: "ជំពូកទី ៨" }, subtitle: { en: "Forms & Validation", km: "ទម្រង់ (Forms) និងការផ្ទៀងផ្ទាត់" }, driveUrl: "" },
      { title: { en: "Chapter 9", km: "ជំពូកទី ៩" }, subtitle: { en: "API Integration & SEO", km: "ការភ្ជាប់ API និង SEO" }, driveUrl: "" },
      { title: { en: "Chapter 10", km: "ជំពូកទី ១០" }, subtitle: { en: "Optimization & Deployment", km: "ការបង្កើនល្បឿន និងការ Deploy" }, driveUrl: "" },
    ],
  },
  {
    slug: "backend-web-dev",
    title: {
      en: "Backend Web Dev",
      km: "ការអភិវឌ្ឍន៍ Backend",
    },
    shortTitle: "BackendWebDev",
    description: {
      en: "Server-side engineering with PHP & Laravel, CodeIgniter, Node.js, Next.js Route Handlers, REST APIs, and security.",
      km: "ការសរសេរកូដផ្នែក Server ជាមួយ PHP & Laravel, CodeIgniter, Node.js, REST APIs និងសុវត្ថិភាពប្រព័ន្ធ។",
    },
    level: {
      en: "Intermediate - Advanced",
      km: "កម្រិតមធ្យម - ខ្ពស់",
    },
    gradient: "from-purple-600 to-pink-600",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    chapters: [
      {
        title: { en: "Chapter 1", km: "ជំពូកទី ១" },
        subtitle: { en: "Introduction to PHP", km: "សេចក្តីផ្តើមអំពី PHP" },
        driveUrl: `<iframe src="https://drive.google.com/file/d/14uFuFHdDfpXUeHcgI2XaFoH8wsR_AWY-/preview" width="640" height="280"></iframe>`,
      },
      { title: { en: "Chapter 2", km: "ជំពូកទី ២" }, subtitle: { en: "HTTP, Routing & Controllers", km: "HTTP, Routing និង Controllers" }, driveUrl: "" },
      { title: { en: "Chapter 3", km: "ជំពូកទី ៣" }, subtitle: { en: "Requests, Validation & Responses", km: "Requests, Validation និង Responses" }, driveUrl: "" },
      { title: { en: "Chapter 4", km: "ជំពូកទី ៤" }, subtitle: { en: "Database & Migrations", km: "Database និង Migrations" }, driveUrl: "" },
      { title: { en: "Chapter 5", km: "ជំពូកទី ៥" }, subtitle: { en: "Eloquent ORM & Relationships", km: "Eloquent ORM និង Relationships" }, driveUrl: "" },
      { title: { en: "Chapter 6", km: "ជំពូកទី ៦" }, subtitle: { en: "Authentication, Sessions & JWT", km: "Authentication, Sessions និង JWT" }, driveUrl: "" },
      { title: { en: "Chapter 7", km: "ជំពូកទី ៧" }, subtitle: { en: "RESTful API Design", km: "ការរចនា RESTful API" }, driveUrl: "" },
      { title: { en: "Chapter 8", km: "ជំពូកទី ៨" }, subtitle: { en: "Middleware & Security", km: "Middleware និងសុវត្ថិភាព" }, driveUrl: "" },
      { title: { en: "Chapter 9", km: "ជំពូកទី ៩" }, subtitle: { en: "File Uploads & Storage", km: "ការផ្ទុកឯកសារ (Uploads)" }, driveUrl: "" },
      { title: { en: "Chapter 10", km: "ជំពូកទី ១០" }, subtitle: { en: "Node.js, Express & Next.js API", km: "Node.js, Express និង Next.js API" }, driveUrl: "" },
      { title: { en: "Chapter 11", km: "ជំពូកទី ១១" }, subtitle: { en: "Error Handling & Testing", km: "ការគ្រប់គ្រងកំហុស និង Testing" }, driveUrl: "" },
      { title: { en: "Chapter 12", km: "ជំពូកទី ១២" }, subtitle: { en: "Deployment & Production", km: "ការដាក់ឱ្យដំណើរការលើ Server" }, driveUrl: "" },
    ],
  },
  {
    slug: "uxuidesign",
    title: {
      en: "UX/UI Design",
      km: "",
    },
    shortTitle: "UX/UI Design",
    description: {
      en: "Server-side engineering with PHP & Laravel, CodeIgniter, Node.js, Next.js Route Handlers, REST APIs, and security.",
      km: "ការសរសេរកូដផ្នែក Server ជាមួយ PHP & Laravel, CodeIgniter, Node.js, REST APIs និងសុវត្ថិភាពប្រព័ន្ធ។",
    },
    level: {
      en: "Fundamental",
      km: "",
    },
    gradient: "from-purple-600 to-pink-600",
    badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400 border-purple-500/20",
    chapters: [
      {
        title: { en: "Chapter 1", km: "ជំពូកទី ១" },
        subtitle: { en: "Introduction to PHP", km: "សេចក្តីផ្តើមអំពី PHP" },
        driveUrl: ``,
      },
      { title: { en: "Chapter 2", km: "ជំពូកទី ២" }, subtitle: { en: "Variables,Operators,Control structures", km: "Variables,Operators,Control structures" }, driveUrl: "" },
      { title: { en: "Chapter 3", km: "ជំពូកទី ៣" }, subtitle: { en: "Functions in PHP,scope, default parameters,return values", km: "Functions in PHP,scope, default parameters,return values" }, driveUrl: "" },
      { title: { en: "Chapter 4", km: "ជំពូកទី ៤" }, subtitle: { en: "Arrays and Strings", km: "Arrays and Strings" }, driveUrl: "" },
      { title: { en: "Chapter 5", km: "ជំពូកទី ៥" }, subtitle: { en: "Form & User input and Validations", km: "Form & User input and Validations" }, driveUrl: "" },
      { title: { en: "Chapter 6", km: "ជំពូកទី ៦" }, subtitle: { en: "CRUD operations using PHP +,MySQL", km: "CRUD operations using PHP +,MySQL" }, driveUrl: "" },
      { title: { en: "Chapter 7", km: "ជំពូកទី ៧" }, subtitle: { en: "Fundamental Laravel Framework", km: "Fundamental Laravel Framework" }, driveUrl: "" },
      { title: { en: "Chapter 8", km: "ជំពូកទី ៨" }, subtitle: { en: "Laravel Routing", km: "Laravel Routing" }, driveUrl: "" },
      { title: { en: "Chapter 9", km: "ជំពូកទី ៩" }, subtitle: { en: "Laravel Blade Engine", km: "Laravel Blade Engine" }, driveUrl: "" },
      { title: { en: "Chapter 10", km: "ជំពូកទី ១០" }, subtitle: { en: "Laravel MVC Pattern", km: "Laravel MVC Pattern" }, driveUrl: "" },
      { title: { en: "Chapter 11", km: "ជំពូកទី ១១" }, subtitle: { en: "Laravel Database & Migrate", km: "Laravel Database & Migrate" }, driveUrl: "" },
      { title: { en: "Chapter 12", km: "ជំពូកទី ១២" }, subtitle: { en: "Laravel Auth & Middleware", km: "Laravel Auth & Middleware" }, driveUrl: "" },
    ],
  },
]
