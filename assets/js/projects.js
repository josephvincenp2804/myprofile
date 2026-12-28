/* ==========================================================================
   Project Data — Pulled from github.com/josephvincenp2804
   All curated builds and GitHub archive repositories.
   ========================================================================== */

window.PORTFOLIO_DATA = {
  projects: [
    {
      title: "Audit Log Report System",
      category: "Full-Stack",
      icon: "fa-clipboard-list",
      accent: "sky",
      description:
        "Full-stack compliance reporting platform pairing a cross-platform Flutter app with a FastAPI backend for automated audit log report generation.",
      tags: ["Flutter", "Dart", "FastAPI", "Python"],
      links: [
        {
          label: "Repository",
          url: "https://github.com/josephvincenp2804/Audit-Log-Report-Generation-System",
          icon: "fa-brands fa-github",
          primary: true,
        },
      ],
    },
    {
      title: "Payment Collection App",
      category: "Mobile",
      icon: "fa-mobile-screen-button",
      accent: "rose",
      description:
        "Cross-platform React Native (Expo) loan & EMI tracking mobile app backed by a Node.js, Express, Prisma ORM, and PostgreSQL REST API.",
      tags: ["React Native", "Expo", "Express", "Prisma", "PostgreSQL"],
      links: [
        {
          label: "Mobile App",
          url: "https://github.com/josephvincenp2804/Payment-App-Frontend",
          icon: "fa-brands fa-github",
          primary: true,
        },
        {
          label: "Backend API",
          url: "https://github.com/josephvincenp2804/Payment-App-Backend",
          icon: "fa-solid fa-server",
          primary: false,
        },
      ],
    },
    {
      title: "FeedbackIQ",
      category: "Full-Stack",
      icon: "fa-chart-line",
      accent: "sky",
      description:
        "Smart full-stack MERN feedback collection and analytics system designed to organize responses and turn insights into action.",
      tags: ["MongoDB", "Express", "React", "Node.js"],
      links: [
        {
          label: "Repository",
          url: "https://github.com/josephvincenp2804/Building-Feedback-Analysis-System",
          icon: "fa-brands fa-github",
          primary: true,
        },
      ],
    },
    {
      title: "Smart E-Commerce Platform",
      category: "Cloud & DevOps",
      icon: "fa-cart-shopping",
      accent: "rose",
      description:
        "Checkout storefront connected to cloud-native microservices handling cart, inventory, payment, and discount workflows inside Docker.",
      tags: ["React", "Python", "Docker", "Microservices"],
      links: [
        {
          label: "Frontend",
          url: "https://github.com/josephvincenp2804/smart-ecom-r",
          icon: "fa-brands fa-github",
          primary: true,
        },
        {
          label: "Services",
          url: "https://github.com/josephvincenp2804/smart-ecom-c",
          icon: "fa-solid fa-cubes",
          primary: false,
        },
      ],
    },
    {
      title: "Secure Health API",
      category: "Cloud & DevOps",
      icon: "fa-shield-halved",
      accent: "sky",
      description:
        "Containerized Python healthcare API featuring TLS certificates, automated key rotation, Jenkins CI pipelines, and runtime monitoring.",
      tags: ["Python", "Docker", "Jenkins", "TLS", "Security"],
      links: [
        {
          label: "Repository",
          url: "https://github.com/josephvincenp2804/secure-health-api",
          icon: "fa-brands fa-github",
          primary: true,
        },
      ],
    },
    {
      title: "Course Platform",
      category: "Cloud & DevOps",
      icon: "fa-graduation-cap",
      accent: "rose",
      description:
        "React + Vite course dashboard configured for AWS Amplify paired with a containerized Python microservice, Kubernetes manifest, and AWS CodeBuild pipeline.",
      tags: ["React", "Vite", "AWS Amplify", "Kubernetes", "Docker"],
      links: [
        {
          label: "Frontend",
          url: "https://github.com/josephvincenp2804/course-frontend-joseph",
          icon: "fa-brands fa-github",
          primary: true,
        },
        {
          label: "Service",
          url: "https://github.com/josephvincenp2804/course-service",
          icon: "fa-solid fa-cloud",
          primary: false,
        },
      ],
    },
    {
      title: "AWS CI/CD Pipeline Template",
      category: "Cloud & DevOps",
      icon: "fa-code-branch",
      accent: "sky",
      description:
        "Reusable AWS CI/CD deployment pipeline template using CodeBuild (buildspec) and CodeDeploy (appspec) configurations.",
      tags: ["AWS", "CodeBuild", "CodeDeploy", "CI/CD"],
      links: [
        {
          label: "Repository",
          url: "https://github.com/josephvincenp2804/pipeline_aws",
          icon: "fa-brands fa-github",
          primary: true,
        },
      ],
    },
    {
      title: "PDF11",
      category: "Tools & Web",
      icon: "fa-file-pdf",
      accent: "rose",
      description:
        "Minimalist client-side PDF toolkit running directly in the browser for quick document tasks with zero server storage.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "PWA"],
      links: [
        {
          label: "Live App",
          url: "https://pdf11-gilt.vercel.app",
          icon: "fa-solid fa-arrow-up-right-from-square",
          primary: true,
        },
        {
          label: "Code",
          url: "https://github.com/josephvincenp2804/PDF11",
          icon: "fa-brands fa-github",
          primary: false,
        },
      ],
    },
    {
      title: "IMG11",
      category: "Tools & Web",
      icon: "fa-image",
      accent: "sky",
      description:
        "Lightweight browser-based image processing utility built to run fast and locally in the browser without uploading files.",
      tags: ["TypeScript", "Next.js", "Canvas API"],
      links: [
        {
          label: "Live App",
          url: "https://pdf11-gilt.vercel.app/img",
          icon: "fa-solid fa-arrow-up-right-from-square",
          primary: true,
        },
        {
          label: "Code",
          url: "https://github.com/josephvincenp2804/IMG11",
          icon: "fa-brands fa-github",
          primary: false,
        },
      ],
    },
    {
      title: "uzchat",
      category: "Tools & Web",
      icon: "fa-comments",
      accent: "rose",
      description:
        "Serverless peer-to-peer browser chat application powered by WebRTC for direct real-time communication without a central message server.",
      tags: ["WebRTC", "JavaScript", "P2P", "HTML"],
      links: [
        {
          label: "Live Demo",
          url: "https://josephvincenp2804.github.io/uzchat/",
          icon: "fa-solid fa-arrow-up-right-from-square",
          primary: true,
        },
        {
          label: "Code",
          url: "https://github.com/josephvincenp2804/uzchat",
          icon: "fa-brands fa-github",
          primary: false,
        },
      ],
    },
    {
      title: "To-Do Task Manager",
      category: "Full-Stack",
      icon: "fa-list-check",
      accent: "sky",
      description:
        "Full-stack task manager web application built for fast daily task tracking and deployed live on Vercel.",
      tags: ["JavaScript", "Full-Stack", "Vercel"],
      links: [
        {
          label: "Live App",
          url: "https://todo-app-coral-seven-85.vercel.app",
          icon: "fa-solid fa-arrow-up-right-from-square",
          primary: true,
        },
        {
          label: "Code",
          url: "https://github.com/josephvincenp2804/todo-app",
          icon: "fa-brands fa-github",
          primary: false,
        },
      ],
    },
    {
      title: "GenCheckPass",
      category: "Tools & Web",
      icon: "fa-key",
      accent: "rose",
      description:
        "Security utility to generate strong random passwords and evaluate password strength in real time, built with Python and Flask.",
      tags: ["Python", "Flask", "Security", "Web"],
      links: [
        {
          label: "Live Demo",
          url: "https://josephvincenp2804.github.io/GenCheckPass/",
          icon: "fa-solid fa-arrow-up-right-from-square",
          primary: true,
        },
        {
          label: "Code",
          url: "https://github.com/josephvincenp2804/GenCheckPass",
          icon: "fa-brands fa-github",
          primary: false,
        },
      ],
    },
    {
      title: "Tic-Tac-Toe Web",
      category: "Game Dev",
      icon: "fa-table-cells",
      accent: "sky",
      description:
        "Interactive browser Tic-Tac-Toe game built with Python and Flask, designed for quick human-vs-AI and browser gameplay.",
      tags: ["Python", "Flask", "HTML", "Game"],
      links: [
        {
          label: "Live Demo",
          url: "https://josephvincenp2804.github.io/tic-tac-toe-web/",
          icon: "fa-solid fa-arrow-up-right-from-square",
          primary: true,
        },
        {
          label: "Code",
          url: "https://github.com/josephvincenp2804/tic-tac-toe-web",
          icon: "fa-brands fa-github",
          primary: false,
        },
      ],
    },
    {
      title: "Lab_Unity",
      category: "Game Dev",
      icon: "fa-gamepad",
      accent: "rose",
      description:
        "Structured Unity lab exercises (1–15) complete with manuals and reference materials covering game development fundamentals.",
      tags: ["Unity", "Game Dev", "Labs"],
      links: [
        {
          label: "Repository",
          url: "https://github.com/josephvincenp2804/Lab_Unity",
          icon: "fa-brands fa-github",
          primary: true,
        },
      ],
    },
  ],

  archive: [
    { name: "git-workshop", meta: "HTML · 2025", url: "https://github.com/josephvincenp2804/git-workshop" },
    { name: "oddeven-js", meta: "JavaScript · Live Pages", url: "https://josephvincenp2804.github.io/oddeven-js/", repo: "https://github.com/josephvincenp2804/oddeven-js" },
    { name: "blog_appf", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/blog_appf" },
    { name: "empapp", meta: "JavaScript · Full-Stack Lab", url: "https://github.com/josephvincenp2804/empapp" },
    { name: "internday3", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/internday3" },
    { name: "Blog_app", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/Blog_app" },
    { name: "BlogApp", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/BlogApp" },
    { name: "FSD_BCAB", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/FSD_BCAB" },
    { name: "detailsfrom", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/detailsfrom" },
    { name: "details-from", meta: "Lab · 2024", url: "https://github.com/josephvincenp2804/details-from" },
    { name: "friendly-fortnight", meta: "Counter · 2024", url: "https://github.com/josephvincenp2804/friendly-fortnight" },
    { name: "ict_express", meta: "Express.js · 2024", url: "https://github.com/josephvincenp2804/ict_express" },
    { name: "StuDb", meta: "JavaScript · 2024", url: "https://github.com/josephvincenp2804/StuDb" },
    { name: "expressjs", meta: "Express.js · 2024", url: "https://github.com/josephvincenp2804/expressjs" },
    { name: "loop", meta: "Lab · 2024", url: "https://github.com/josephvincenp2804/loop" },
    { name: "todologinpage", meta: "HTML · Live Pages", url: "https://github.com/josephvincenp2804/todologinpage" },
    { name: "form", meta: "Form Validation · 2023", url: "https://github.com/josephvincenp2804/form" },
    { name: "profile_exam", meta: "HTML · 2023", url: "https://github.com/josephvincenp2804/profile_exam" },
    { name: "kerala-tourisim", meta: "HTML · 2023", url: "https://github.com/josephvincenp2804/kerala-tourisim" },
    { name: "iron-man", meta: "HTML · 2023", url: "https://github.com/josephvincenp2804/iron-man" },
  ],
};
