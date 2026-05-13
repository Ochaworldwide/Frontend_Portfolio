export interface Experience {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string | null
  description: string
  responsibilities: string[]
  technologies: string[]
}

export const experiencesData: Experience[] = [
  {
    id: "senior-engineer",
    company: "Nuedesk Inc",
    position: "Frontend Engineer",
    startDate: "2022-01",
    endDate: null,
    description:
      "Leading frontend architecture and development for customer-facing products",
    responsibilities: [
      "Led redesign of core dashboard, improving performance by 60%",
      "Mentored 5 junior developers and established coding standards",
      "Architected reusable component library reducing development time by 40%",
      "Implemented comprehensive testing strategy improving code coverage to 85%",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Testing Library",
    ],
  },
  {
    id: "fullstack-engineer",
    company: "Dcarbon Solutions",
    position: "Frontend Engineer",
    startDate: "2020-06",
    endDate: "2022-12",
    description: "Developed  features for SaaS products serving 10K+ users",
    responsibilities: [
      "Built 15+ new features from design to production",
      "Reduced API response time from 2s to 200ms through optimization",
      "Implemented CI/CD pipeline reducing deployment time by 70%",
      "Collaborated with product team on feature prioritization and UX improvements",
    ],
    technologies: ["React", "Tailwind CSS", "TypeScript", "AWS"],
  },
  {
    id: "junior-developer",
    company: "Techroom Services",
    position: "Junior Frontend Developer",
    startDate: "2019-02",
    endDate: "2020-05",
    description:
      "Developed and maintained frontend features for multiple client projects",
    responsibilities: [
      "Built responsive UI components with React and CSS",
      "Fixed 200+ bugs and improved application performance",
      "Participated in code reviews and learned from senior developers",
      "Created documentation for common components and patterns",
    ],
    technologies: ["React", "JavaScript", "HTML/CSS", "Git", "Webpack"],
  },
];
