export interface ExternalLink {
  text: string;
  name?: string;
  link: string;
}

export interface NamedExternalLink extends ExternalLink {
  name: string;
}

export interface Publication {
  title: string;
  authors: string;
  authorNote?: string;
  conference: string;
  year: number;
  featured?: boolean;
  github?: {
    repo: string;
    withStar?: boolean;
  };
  arxiv?: string;
  scholar?: string;
  poster?: ExternalLink;
  paper?: ExternalLink;
  slide?: ExternalLink;
  link?: string;
  otherLinks?: NamedExternalLink[];
}

export interface AwardsAndHonors {
  title: string;
  descriptions: string[];
  yearMonth: string;
  emphasize: boolean;
}

export interface AcademicService {
  title: string;
  descriptions: string[];
}

export interface OpenSourceContribution {
  name: string;
  url: string;
  role?: string;
  descriptions: string[];
}

export interface WorkExperience {
  company: string;
  position: string;
  period: {
    start: string;
    end: string;
  };
  descriptions: string[];
}

export interface Education {
  institution: string;
  department: string;
  degree: string;
  period: {
    start: string;
    end: string;
  };
  notes: string[];
}

export interface OtherExperience {
  place: string;
  period: {
    start: string;
    end: string;
  };
  descriptions: string[];
  notes: string[];
}
