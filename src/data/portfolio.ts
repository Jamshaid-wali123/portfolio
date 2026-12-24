// Edit this file to update the content of the site.
// Photos: public/profile.jpg is the hero, public/about.jpg is the About section.

export const profile = {
  name: "Muhammad Jamshaid Wali",
  shortName: "Jamshaid Wali",
  roles: ["Full Stack Developer", "Software Engineer", "ASP.NET Core Developer"],
  location: "Islamabad, Pakistan",
  email: "muhammadjamshaid918@gmail.com",
  phone: "0334-6307881",
  phoneHref: "tel:+923346307881",
  /** Country code first, digits only. */
  whatsapp: "923346307881",
  /** Already typed in the chat when a visitor opens WhatsApp. */
  whatsappMessage:
    "Hi Jamshaid, I saw your portfolio and would like to talk to you about a job opportunity.",
  github: "https://github.com/Jamshaid-Wali123",
  linkedin: "https://linkedin.com/in/muhammad-jamshaid-wali-944b572a2",
  cv: "/Muhammad_Jamshaid_Wali_CV.pdf",
};

export const stats = [
  { value: "2", label: "Full-stack projects" },
  { value: "12", label: "Core technologies" },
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
      "A web application where schools manage their students, classes, sections and daily attendance, with a separate role for each kind of staff member.",
    points: [
      "Student, class and section records with attendance marking and history",
      "Secure login and role-based access with ASP.NET Core Identity",
      "MySQL database managed through Entity Framework Core migrations",
    ],
    stack: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "MySQL"],
    preview: "school",
    repo: "https://github.com/Jamshaid-wali123/SchoolManagementSystem",
  },
  {
    title: "Household Budget Management",
    kind: "Expense tracker",
    summary:
      "A budgeting application for recording household expenses by category, setting budgets and reviewing each month's spending.",
    points: [
      "Budgets, categorised expenses, expense history and monthly reports",
      "Secure login with ASP.NET Core Identity and user roles",
      "Admin area for users, categories, activity logs and settings",
    ],
    stack: ["C#", "ASP.NET Core MVC", "Entity Framework Core", "MySQL"],
    preview: "expenses",
    repo: "https://github.com/Jamshaid-wali123/HouseholdBudgetManagement",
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
