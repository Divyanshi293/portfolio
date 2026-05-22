import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  github,
  figma,
  docker,
  numericlogo,
  morganlogo,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  mysql,
  githublogo
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Fullstack Developer",
    icon: web,
  },
  {
    title: "React.js Developer",
    icon: mobile,
  },
  {
    title: "Backend Developer",
    icon: backend,
  },
  {
    title: "Fronted Developer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Mysql",
    icon: mysql,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  // {
  //   // name: "Redux Toolkit",
  //   // icon: redux,
  // },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  // {
  //   // name: "Three JS",
  //   // icon: threejs,
  // },
  {
    name: "gitHub",
    icon: githublogo,
  },
  // {
  //   name: "figma",
  //   icon: figma,
  // },
  // {
  //   name: "docker",
  //   icon: docker,
  // },
];

const experiences = [
  {
    title: "FullStack Developer",
    company_name: "Morgan Soft innovation",
    icon: morganlogo,
    iconBg: "#383E56",
    date: "September 2025 - December 2025",
    points: [
    "Full-Stack Developer with hands-on experience in building scalable web applications using HTML, CSS, Tailwind CSS, JavaScript, Node.js, MySQL, and phpMyAdmin for database management.",
    "Worked on real-world projects including Job Portal,HRMS (Human Resource Managment System) with focus on responsive UI, API integration, and performance optimization.",
    "Skilled in developing user-friendly interfaces, backend functionalities, and seamless frontend–backend communication.",
   "Passionate about writing clean code, solving real-world problems, and delivering smooth digital experiences.",

    ],
  },
  {
    title: "React.js Developer",
    company_name: "Morgan Soft innovation",
    icon: morganlogo,
    iconBg: "#383E56",
    date: "september 2025 - December 2025",
    points: [
      "Developed and maintained modern web applications using React.js, Node.js, and related technologies at Morgan Soft Innovation Pvt. Ltd.",
    "Built responsive and user-friendly interfaces for Job Portal and HRMS platforms with optimized performance and cross-browser compatibility.",
    "Integrated REST APIs and developed reusable components for smooth frontend and backend communication.",
    " Worked on recruiter workflows, job posting modules, and candidate management systems while ensuring clean code quality and seamless user experience.",
     
    ],
  },
  {
    title: "Backend Developer",
    company_name: "Numeric infosysytem Pvt.Ltd",
   icon: numericlogo,
    iconBg: "#E6DEDD",
    date: "March 2025 - August 2025",
    points: [
     "Developed and maintained backend functionalities using Node.js, Express.js, MySQL, and phpMyAdmin at Numeric Infosystem Pvt. Ltd.",
     "Built and integrated REST APIs for Food Ordering and Movie Ticket Booking platforms to ensure smooth data flow and application performance.",
     "Managed databases, handled server-side logic, and optimized backend operations for better efficiency and scalability.",
     "Collaborated with the development team to deliver secure, responsive, and high-performance web applications."
    ],
  },
  {
    title: "Fronted Developer",
    company_name: "Numeric infosysytem Pvt.Ltd",
    icon: numericlogo,
    iconBg: "#E6DEDD",
    date: "March 2025 - August 2025",
    points: [
     "Developed responsive and interactive frontend applications using  HTML, CSS, JavaScript, Redux, and Material UI at Numeric Infosystem Pvt. Ltd.",
     "Designed and implemented user-friendly interfaces for Food Ordering and Movie Ticket Booking platforms with cross-browser compatibility.",
     "Integrated REST APIs and managed application state efficiently for seamless user interactions.",
     "Collaborated with the development team to build reusable UI components, improve performance, and deliver smooth user experiences.",

    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Car Rent",
    description:
      "Web-based platform that allows users to search, book, and manage car rentals from various providers, providing a convenient and efficient solution for transportation needs.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "tailwind",
        color: "pink-text-gradient",
      },
    ],
    image: carrent,
    source_code_link: "https://github.com/",
  },
  {
    name: "Job IT",
    description:
      "Web application that enables users to search for job openings, view estimated salary ranges for positions, and locate available jobs based on their current location.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "restapi",
        color: "green-text-gradient",
      },
      {
        name: "scss",
        color: "pink-text-gradient",
      },
    ],
    image: jobit,
    source_code_link: "https://github.com/",
  },
  {
    name: "Trip Guide",
    description:
      "A comprehensive travel booking platform that allows users to book flights, hotels, and rental cars, and offers curated recommendations for popular destinations.",
    tags: [
      {
        name: "nextjs",
        color: "blue-text-gradient",
      },
      {
        name: "supabase",
        color: "green-text-gradient",
      },
      {
        name: "css",
        color: "pink-text-gradient",
      },
    ],
    image: tripguide,
    source_code_link: "https://github.com/",
  },
];

export { services, technologies, experiences, testimonials, projects };