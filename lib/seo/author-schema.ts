// lib/seo/author-schema.ts

export interface AuthorSchemaProps {
  name: string;
  url: string;
  avatarUrl?: string;
  bio: string;
  expertise: string[];
  certifications: string[];
  yearsExperience: number;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
    instagram?: string;
    youtube?: string;
    [key: string]: string | undefined;
  };
}

export function generateAuthorSchema({
  name,
  url,
  avatarUrl,
  bio,
  expertise,
  certifications,
  yearsExperience,
  socialLinks,
}: AuthorSchemaProps) {
  const validSocialLinks = socialLinks 
    ? Object.values(socialLinks).filter((link): link is string => Boolean(link)) 
    : [];

  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${url}#person`,
    name,
    url,
    image: avatarUrl,
    description: bio,
    jobTitle: 'Lead Technician & Full-Stack Developer',
    worksFor: {
      '@type': 'Organization',
      '@id': 'https://riznetofficial.com#organization',
      name: 'Riz.Net Official',
      url: 'https://riznetofficial.com',
    },
    knowsAbout: expertise,
    hasCredential: certifications.map(cert => ({
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'certification',
      name: cert,
      recognizedBy: {
        '@type': 'Organization',
        name: 'Asosiasi Teknisi Elektronika Indonesia (ATEI)',
      }
    })),
    yearsOfExperience: yearsExperience,
    sameAs: validSocialLinks,
  };
}