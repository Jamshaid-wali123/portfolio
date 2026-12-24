// Edit this file to update the content of the site.
// Photos: public/profile.jpg is the hero, public/about.jpg is the About section.

export const profile = {
  name: "Muhammad Jamshaid Wali",
  shortName: "Jamshaid Wali",
  roles: ["Full Stack Developer", "Software Engineer", "React & Next.js Developer"],
  location: "Islamabad, Pakistan",
  email: "muhammadjamshaid918@gmail.com",
  phone: "0334-6307881",
  phoneHref: "tel:+923346307881",
  /** Country code first, digits only. */
  whatsapp: "923346307881",
  /** Already typed in the chat when a visitor opens WhatsApp. */
  whatsappMessage:
    "Hi Jamshaid, I saw your portfolio and would like to talk to you about an opportunity.",
  github: "https://github.com/Jamshaid-Wali123",
  linkedin: "https://linkedin.com/in/muhammad-jamshaid-wali-944b572a2",
  cv: "/Muhammad_Jamshaid_Wali_CV.pdf",
};

export const stats = [
  { value: "2", label: "Full-stack projects" },
  { value: "10", label: "Core technologies" },
  { value: "BS", label: "Software Engineering" },
];

export type Project = {
  title: string;
  kind: string;
  summary: string;
  points: string[];
  stack: string[];
  /** Which built-in illustration to show when there is no screenshot. */
  preview: "school" | "expenses";
  /** Screenshot in /public, for example "/school.png". Replaces the illustration. */
  image?: string;
  /** The project's own repository link. */
  repo?: string;
  /** Live site link. */
  demo?: string;
};

export const projects: Project[] = [
  {
    title: "School Management System",
    kind: "Management system",
    summary:
      "A full-stack web application where administrators and staff manage student records, attendance and academic information.",
    points: [
      "RESTful APIs built with Express.js on a MySQL database",
      "Create, read, update and delete operations for school data",
      "Responsive interface for administrators and staff",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Node.js", "Express.js", "MySQL"],
    preview: "school",
  },
  {
    title: "Household Management System",
    kind: "Expense tracker",
    summary:
      "A personal finance application for recording daily income and expenses, and seeing where the money goes each month.",
    points: [
      "Category-based expenses with monthly summaries and reports",
      "Secure user authentication",
      "Clean, responsive interface with real-time data updates",
    ],
    stack: ["React.js", "Next.js", "Node.js", "Express.js", "MySQL"],
    preview: "expenses",
  },
];

export const education = [
  {
    title: "BS Software Engineering",
    place: "National University of Modern Languages (NUML), Islamabad",
    years: "2020 – 2024",
    detail:
      "Data structures and algorithms, object-oriented programming, programming fundamentals and requirements engineering.",
  },
  {
    title: "Intermediate (FSc)",
    place: "Government Post Graduate College, Kohat",
    years: "2018 – 2020",
  },
  {
    title: "Matriculation",
    place: "Madina Public School, Kohat",
    years: "2016 – 2018",
  },
];
