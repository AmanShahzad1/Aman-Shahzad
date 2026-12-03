export const site = {
  name: 'Aman Shahzad',
  role: 'Full Stack Developer',
  url: 'https://amanshahzad.com',
  email: 'johnshahzadaman@gmail.com',
  phone: '+92 332 4300597',
  location: {
    city: 'Lahore',
    country: 'Pakistan',
    timezone: 'UTC+5',
  },
  availability: ['Remote-first', 'Open to relocation'],
  tagline: 'I build web systems that stay fast when the load arrives.',
  description:
    'Aman Shahzad is a full-stack developer in Lahore, Pakistan, building fast, scalable web platforms with Next.js, Node.js, PostgreSQL and Cloudflare Workers, plus applied AI with LLMs and RAG.',
  cv: '/aman-shahzad-cv.pdf',
  socials: {
    github: 'https://github.com/AmanShahzad1',
    linkedin: 'https://www.linkedin.com/in/aman-shahzad-b40431246',
  },
} as const;

export type Site = typeof site;
