export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  role: string;
  impact: string;
}

export const projectsData: Project[] = [
  {
    id: "dashboard",
    title: "Customer Support Dashboard",
    description:
      "Real-time customer support management platform with analytics and team collaboration",
    longDescription:
      "Built a comprehensive customer support dashboard enabling teams to manage tickets, track metrics, and collaborate in real-time. The platform processes 1000+ support tickets daily with real-time notifications.",
    technologies: [
      "React",
      "TypeScript",
      "Redux",
      "REST API",
      "Material-UI",
      "Chart.js",
    ],
    features: [
      "Real-time ticket management system",
      "Advanced filtering and search capabilities",
      "Team collaboration with live notifications",
      "Comprehensive analytics dashboard",
      "Customer interaction history",
    ],
    image:
      "https://cdn.prod.website-files.com/69afd68c0ab61db0c753cbf8/69be7044b582f4f2a7121cdd_logo%20blue.png",
    liveUrl: "https://app.nuedesk.com/dashboard",
    githubUrl: "https://github.com",
    role: "Lead Frontend Developer",
    impact: "Reduced response time by 40% and improved team efficiency",
  },
  {
    id: "techroom-workspace",
    title: "TechRoom Workspace",
    description:
      "Centralized platform for team collaboration and project execution",
    longDescription:
      "TechRoom Workspace is a robust SaaS solution enabling seamless team collaboration, project tracking, and resource management. It supports hundreds of teams by providing real-time updates and dynamic project views.",
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Real-time team collaboration",
      "Advanced project and task management",
      "Role-based access controls",
      "Integrated chat and notifications",
      "Real-time performance dashboards",
    ],
    image: "https://workspace.techroom.ng/build/assets/workspace-cec0bb23.svg",
    liveUrl: "https://workspace.techroom.ng",
    githubUrl: "https://github.com",
    role: "Frontend Developer",
    impact:
      "Boosted team productivity by 35% with 98% uptime and seamless collaboration flow.",
  },
  {
    id: "dcarbon",
    title: "DCarbon Solutions Platform",
    description:
      "Sustainability and renewable energy platform focused on carbon tracking, solar certification, and clean energy management.",
    longDescription:
      "Developed a scalable sustainability platform for DCarbon Solutions that helps businesses and solar asset owners manage renewable energy certification, carbon reporting, and environmental impact tracking. The platform streamlines the registration and monitoring of distributed solar systems while providing real-time analytics, compliance reporting, and operational insights for enterprise clients.",
    technologies: [
      "React",
      "TypeScript",
      "TanStack Query",
      "AWS",
      "Tailwind CSS",
      "REST APIs",
    ],
    features: [
      "Real-time renewable energy analytics",
      "Carbon tracking and reporting dashboard",
      "Solar certification management system",
      "Advanced data filtering and reporting",
      "Role-based admin and user management",
      "Exportable sustainability reports",
      "Responsive enterprise dashboard",
    ],
    image:
      "https://res.cloudinary.com/dlrmnatcw/image/upload/v1773225170/solar_powered_2a19252162.png",
    liveUrl: "https://dcarbon.solutions",
    githubUrl: "https://github.com",
    role: "Lead Frontend Engineer",
    impact:
      "Improved operational visibility for renewable energy stakeholders and streamlined sustainability reporting workflows for enterprise-scale solar projects.",
  },
  {
    id: "tenyne",
    title: "Tenyne E-Commerce Platform",
    description:
      "Modern multi-vendor e-commerce platform delivering seamless online shopping experiences with secure payments and scalable storefront management.",
    longDescription:
      "Engineered a high-performance e-commerce platform for Tenyne focused on delivering fast, secure, and user-friendly online shopping experiences. The application supports dynamic product management, seamless checkout flows, order processing, and responsive storefront experiences across devices. Built with scalability and performance in mind, the platform enables businesses to efficiently manage products, inventory, customer orders, and payment operations from a centralized admin system.",
    technologies: [
      "Next.js",
      "React",
      "Stripe API",
      "Tailwind CSS",
      "TypeScript",
      "REST APIs",
    ],
    features: [
      "Dynamic product catalog with smart search and filtering",
      "Secure shopping cart and checkout experience",
      "Stripe-powered payment integration",
      "Order tracking and customer purchase history",
      "Inventory and product management dashboard",
      "Responsive and optimized storefront UI",
      "Admin tools for order and customer management",
    ],
    image:
      "https://tenyne.com/_next/image?url=%2Fimages%2Flogos%2Ftenyne.png&w=128&q=75",
    liveUrl: "https://tenyne.com",
    githubUrl: "https://github.com",
    role: "Lead Frontend Developer",
    impact:
      "Delivered a scalable commerce experience that improved customer engagement, streamlined online transactions, and supported high-volume product and order management workflows.",
  },
];
