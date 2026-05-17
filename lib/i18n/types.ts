export type Language = "en" | "id";

export interface Translation {
  hero: {
    greeting: string;
    description: string;
    downloadCv: string;
    more: string;
    expertise: string;
  };
  navbar: {
    home: string;
    about: string;
    stem: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    contactBtn: string;
    sections: string;
  };
  common: {
    loading: string;
    viewProject: string;
    code: string;
    readImpact: string;
    showLess: string;
    problem: string;
    solution: string;
    impact: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    highlights: string[];
    whyHireMe: string;
    haveProject: string;
    discuss: string;
    emailMe: string;
    badges: {
      workaholic: string;
      communicative: string;
      cooperative: string;
      perfectionist: string;
    };
  };
  skills: {
    eyebrow: string;
    title: string;
    list: {
      title: string;
      description: string;
      items: { name: string; detail: string }[];
    }[];
  };
  projects: {
    eyebrow: string;
    title: string;
    all: string;
    web: string;
    education: string;
    stem: string;
    noProjects: string;
  };
  contact: {
    title: string;
    subtitle: string;
    description: string;
    name: string;
    email: string;
    subject: string;
    message: string;
    placeholders: {
      name: string;
      email: string;
      subject: string;
      message: string;
    };
    send: string;
    sending: string;
    success: string;
    error: string;
  };
  footer: {
    description: string;
    touch: string;
    menu: string;
    rights: string;
    privacy: string;
    terms: string;
  };
}
