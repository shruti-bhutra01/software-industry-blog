
export const articles = [
  {
    id: 1,
    category: "Artificial Intelligence",
    icon: "AI",
    theme: "purple",
    title: "How AI Is Transforming Software Development",
    description:
      "Discover how intelligent tools are changing the way developers write, test and maintain software.",
    sections: [
      {
        heading: "A new era of software development",
        text: "Artificial intelligence is becoming an important part of modern software development. Developers can use AI-powered assistants to generate code, understand unfamiliar programming languages and identify potential bugs. These tools reduce repetitive work and allow engineers to spend more time solving complex problems.",
      },
      {
        heading: "AI-powered testing and debugging",
        text: "AI can assist with generating test cases, reviewing code and identifying unusual application behaviour. However, generated suggestions must be reviewed carefully because AI tools can produce incorrect or insecure code.",
      },
      {
        heading: "The role of human developers",
        text: "AI does not remove the need for programming knowledge. Developers must understand software architecture, security, business requirements and user experience. The most effective approach combines intelligent automation with human judgment.",
      },
      {
        heading: "Preparing for the future",
        text: "Aspiring developers should strengthen their programming fundamentals while learning how to use AI responsibly. Understanding the limitations of these tools is just as important as understanding their capabilities.",
      },
    ],
  },
  {
    id: 2,
    category: "Web Development",
    icon: "</>",
    theme: "blue",
    title: "Building Modern Web Applications",
    description:
      "Explore the frameworks, techniques and principles behind fast, accessible and scalable websites.",
    sections: [
      {
        heading: "Modern frontend frameworks",
        text: "React and Next.js help developers build applications using reusable components. This approach improves code organization and makes large applications easier to maintain.",
      },
      {
        heading: "Performance and accessibility",
        text: "A professional website should load quickly and remain usable across different devices. Optimized assets, semantic HTML, keyboard navigation and responsive layouts contribute to a better user experience.",
      },
      {
        heading: "Component-based architecture",
        text: "Separating navigation, article cards and other interface elements into reusable components reduces code duplication. Components can receive data through props and manage interactive behaviour through state.",
      },
      {
        heading: "Building for real users",
        text: "Successful web applications balance attractive design with usability, reliability and maintainability. Testing on different screen sizes and browsers helps identify problems before deployment.",
      },
    ],
  },
  {
    id: 3,
    category: "Cloud & DevOps",
    icon: "☁",
    theme: "green",
    title: "Understanding Cloud Computing and DevOps",
    description:
      "Learn how modern software teams deploy, monitor and maintain applications efficiently.",
    sections: [
      {
        heading: "What is cloud computing?",
        text: "Cloud computing provides access to computing resources such as servers, databases and storage through the internet. Organizations can scale resources according to their requirements without maintaining every physical server themselves.",
      },
      {
        heading: "The importance of DevOps",
        text: "DevOps encourages collaboration between development and operations teams. Automation, continuous integration and continuous delivery help teams release software more consistently.",
      },
      {
        heading: "Continuous integration and delivery",
        text: "CI/CD pipelines can automatically build and test applications when developers submit changes. This helps detect problems earlier and reduces repetitive manual deployment tasks.",
      },
      {
        heading: "Essential tools",
        text: "Git, GitHub Actions, Docker and cloud platforms are commonly used in modern development workflows. Beginners should first understand version control and application deployment before exploring complex infrastructure.",
      },
    ],
  },
  {
    id: 4,
    category: "Cybersecurity",
    icon: "01",
    theme: "orange",
    title: "Why Cybersecurity Matters in Software",
    description:
      "Understand the importance of protecting applications, user information and digital infrastructure.",
    sections: [
      {
        heading: "Security from the beginning",
        text: "Security should be considered throughout the software development lifecycle. Waiting until an application is completed can make vulnerabilities more difficult and expensive to fix.",
      },
      {
        heading: "Common security concerns",
        text: "Weak authentication, insecure data storage and improper input validation can expose applications to attacks. Developers should follow secure coding practices and keep software dependencies updated.",
      },
      {
        heading: "Protecting sensitive information",
        text: "Passwords, API keys and private credentials should never be committed to public GitHub repositories. Sensitive information must be managed using appropriate environment variables and secure storage.",
      },
      {
        heading: "Continuous improvement",
        text: "Regular security reviews, automated dependency checks and responsible testing help organizations reduce risk. Cybersecurity is an ongoing responsibility rather than a one-time task.",
      },
    ],
  },
  {
    id: 5,
    category: "Software Testing",
    icon: "✓",
    theme: "pink",
    title: "The Importance of Software Testing",
    description:
      "Discover how testing improves software reliability, quality and customer satisfaction.",
    sections: [
      {
        heading: "Why testing is necessary",
        text: "Software testing helps identify defects before applications reach users. Reliable software reduces maintenance costs and improves confidence in new releases.",
      },
      {
        heading: "Different types of testing",
        text: "Unit testing checks individual functions or components. Integration testing verifies how different parts work together, while end-to-end testing evaluates complete user workflows.",
      },
      {
        heading: "Manual and automated testing",
        text: "Manual testing is valuable for exploring user experience and unexpected behaviour. Automated testing is useful for repeatedly checking important functionality whenever the code changes.",
      },
      {
        heading: "Building a quality-focused culture",
        text: "Developers should test their own changes, review code and verify production builds. Quality is a shared responsibility across the entire software development team.",
      },
    ],
  },
  {
    id: 6,
    category: "Career & Skills",
    icon: "{ }",
    theme: "indigo",
    title: "Essential Skills for Modern Software Developers",
    description:
      "A practical guide to the technical and professional skills needed to grow in the software industry.",
    sections: [
      {
        heading: "Strong programming fundamentals",
        text: "Developers should understand variables, functions, arrays, objects, algorithms and problem-solving. These concepts remain valuable even when programming languages and frameworks change.",
      },
      {
        heading: "Version control and collaboration",
        text: "Git allows developers to track changes, create branches and collaborate on projects. Writing meaningful commit messages and maintaining clear documentation are important professional habits.",
      },
      {
        heading: "Communication and teamwork",
        text: "Software development involves understanding requirements, discussing solutions and receiving feedback. Clear communication helps teams avoid misunderstandings and deliver better products.",
      },
      {
        heading: "Continuous learning",
        text: "The software industry evolves continuously. Building practical projects, reading documentation and learning from experienced developers help beginners improve their skills and confidence.",
      },
    ],
  },
];

export function getReadingTime(article) {
  const text = [
    article.title,
    article.description,
    ...article.sections.map(
      (section) => section.heading + " " + section.text
    ),
  ].join(" ");

  const words = text.trim().split(/\s+/).length;

  return Math.max(1, Math.ceil(words / 180));
}
