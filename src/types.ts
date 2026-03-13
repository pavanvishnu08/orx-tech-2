export interface Service {
  title: string;
  items: string[];
  description: string;
}

export interface Industry {
  name: string;
  description: string;
  icon: string;
}

export interface Metric {
  label: string;
  value: string;
  suffix?: string;
}

export interface CaseStudy {
  title: string;
  problem: string;
  solution: string;
  outcome: string;
  category?: string;
}

export interface Insight {
  title: string;
  category: string;
  date: string;
  image: string;
}

export interface Job {
  title: string;
  location: string;
  type: string;
}
