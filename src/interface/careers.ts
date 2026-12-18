/* Careers: one job per file in src/data/careers/<slug>.md */

export interface ICareer {
  slug: string; // = file name -> /careers/<slug>/
  title: string;
  department: string; // used for the filter chips
  location: string;
  employmentType: string; // e.g. Full-time
  workMode?: string; // e.g. On-site, Hybrid, Remote
  experience: string;
  qualification: string;
  offeredSalary?: string; // leave out to hide the row
  datePosted: string; // 'YYYY-MM-DD'
  expirationDate?: string; // 'YYYY-MM-DD'
  shortDescription: string;
  jobSkills: string[];
  metaTitle?: string;
  metaDescription?: string;
  content: string; // markdown body: Job Description, What you'll bring, Benefits
}

/** Light version for the openings list (no markdown body) */
export type ICareerCard = Omit<ICareer, 'content' | 'qualification' | 'metaTitle' | 'metaDescription'> & {
  postedLabel: string; // "30 Aug 2026"
};

/** Position options for the CV form */
export interface ICareerOption {
  slug: string;
  title: string;
}
