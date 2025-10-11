export type Project = {
  slug: string;
  title: string;
  role: string;
  company?: string;
  period?: { start: string; end?: string };
  summary: string;
  highlights: string[];
  stack: string[];
  tags: string[];
  metrics?: { name: string; value: string }[];
  links?: { label: string; url: string }[];
  cover?: string;
  featured?: boolean;
  bodyMdx?: string;
};

export type BookStatus = 'reading' | 'read' | 'to-read';

export type Book = {
  id: string;
  title: string;
  author: string;
  year?: number;
  isbn13?: string;
  coverUrl?: string;
  pages?: number;
  categories?: string[];
  language?: string;
  status: BookStatus;
  rating?: number;
  startedAt?: string;
  finishedAt?: string;
  tags?: string[];
  notes?: string;
  quotes?: { text: string; page?: number }[];
  links?: { label: string; url: string }[];
};

export type Profile = {
  name: string;
  role: string;
  location: string;
  headline: string;
  email: string;
  socials: {
    github?: string;
    linkedin?: string;
    x?: string;
    goodreads?: string;
  };
};

export type TimelineItem = {
  period: string;
  role: string;
  company: string;
  highlights: string[];
};

export type Skill = {
  category: string;
  skills: { name: string; level: number }[];
};
