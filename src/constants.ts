import { Service, Industry, Metric, CaseStudy, Insight, Job } from './types';

export const SERVICES: Service[] = [
  {
    title: "Technology Solutions",
    items: [
      "Application Innovation",
      "Cloud Engineering",
      "Data & AI Platforms",
      "Enterprise Software Development",
      "Digital Transformation Consulting"
    ],
    description: "We design and implement modern technology platforms that enable organizations to innovate faster and scale efficiently."
  },
  {
    title: "Workforce Solutions",
    items: [
      "IT Staffing",
      "Contingent Workforce",
      "Direct Hiring",
      "Recruitment Process Outsourcing",
      "Hire-Train-Deploy Programs"
    ],
    description: "We connect enterprises with highly skilled technology professionals who drive business transformation."
  }
];

export const INDUSTRIES: Industry[] = [
  {
    name: "Banking & Financial Services",
    description: "Modernizing legacy systems with secure, scalable cloud and AI solutions for the future of finance.",
    icon: "Landmark"
  },
  {
    name: "Retail & E-commerce",
    description: "Driving omnichannel success through data-driven customer insights and robust digital platforms.",
    icon: "ShoppingBag"
  },
  {
    name: "Healthcare",
    description: "Transforming patient care with integrated enterprise systems and secure data analytics.",
    icon: "Stethoscope"
  },
  {
    name: "Government & Public Sector",
    description: "Enhancing public services through digital innovation and secure workforce solutions.",
    icon: "Building2"
  },
  {
    name: "Communication & Media",
    description: "Scaling content delivery and engagement with advanced technology and elite talent.",
    icon: "Radio"
  },
  {
    name: "Technology",
    description: "Accelerating product development and innovation for global tech leaders.",
    icon: "Cpu"
  }
];

export const METRICS: Metric[] = [
  { label: "Technology professionals in network", value: "10,000", suffix: "+" },
  { label: "On-time project delivery", value: "98", suffix: "%" },
  { label: "Client satisfaction", value: "95", suffix: "%" },
  { label: "Years of industry experience", value: "15", suffix: "+" }
];

export const WHY_CHOOSE: string[] = [
  "Enterprise technology expertise",
  "Global talent network",
  "Proven digital transformation frameworks",
  "Industry-aligned consulting approach",
  "Long-term client partnerships"
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Cloud Infrastructure Modernization for a Financial Enterprise",
    category: "Cloud Engineering",
    problem: "Legacy on-premise infrastructure causing scalability bottlenecks and high operational costs.",
    solution: "Migrated core banking applications to a hybrid multi-cloud environment with automated CI/CD pipelines.",
    outcome: "40% reduction in infrastructure costs and 3x faster deployment cycles."
  },
  {
    title: "AI-Powered Data Analytics Platform for Retail Operations",
    category: "AI & Innovation",
    problem: "Inability to process real-time customer data across thousands of physical and digital touchpoints.",
    solution: "Implemented a centralized AI-driven data platform for real-time inventory and customer behavior analysis.",
    outcome: "25% increase in cross-sell conversion and optimized supply chain efficiency."
  },
  {
    title: "Enterprise Application Transformation for Healthcare Systems",
    category: "Digital Transformation",
    problem: "Fragmented patient data systems leading to inefficiencies in care delivery and compliance risks.",
    solution: "Developed a unified enterprise application layer integrating EHR systems with modern patient portals.",
    outcome: "Improved patient outcomes and 100% compliance with new healthcare data regulations."
  }
];

export const INSIGHTS: Insight[] = [
  {
    title: "The Future of AI in Enterprise Operations",
    category: "AI & Innovation",
    date: "March 10, 2024",
    image: "https://picsum.photos/seed/ai-future/800/600"
  },
  {
    title: "Modern Cloud Strategies for Financial Institutions",
    category: "Cloud Engineering",
    date: "March 05, 2024",
    image: "https://picsum.photos/seed/cloud-finance/800/600"
  },
  {
    title: "The Evolution of IT Staffing in the Age of Automation",
    category: "Workforce Solutions",
    date: "February 28, 2024",
    image: "https://picsum.photos/seed/staffing/800/600"
  }
];

export const JOBS: Job[] = [
  { title: "Senior Cloud Architect", location: "New York / Remote", type: "Full-time" },
  { title: "AI/ML Engineer", location: "London / Hybrid", type: "Full-time" },
  { title: "Enterprise Account Executive", location: "Singapore", type: "Full-time" },
  { title: "Full Stack Developer", location: "Remote", type: "Contract" }
];
