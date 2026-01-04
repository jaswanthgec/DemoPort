// Types used across the portfolio application

// Project type definition
export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  categories: string[];
  technologies: string[];
  demoUrl: string;
  githubUrl: string;
}

// Skill type definition
export interface Skill {
  name: string;
  proficiency: number;
}

// SkillCategory type definition
export interface SkillCategory {
  category: string;
  skills: Skill[];
}

// Experience type definition
export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  skills: string[];
  link: string;
}

// Education type definition
export interface Education {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
  gpa: string;
}

// Certification type definition
export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  icon: string;
}