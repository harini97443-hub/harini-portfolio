export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  githubUrl: string;
  imageUrl: string;
  viewUrl?: string;
  category: 'Artificial Intelligence' | 'Web Development' | 'Other';
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface SkillCategory {
  title: string;
  skills: {
    name: string;
    percentage: number;
    color: string;
  }[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  category: 'Coding' | 'Certification' | 'Academic';
}
