import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function seedAuthors() {
  const authors = [
    {
      full_name: 'Rizelwinhaner',
      slug: 'rizelwinhaner',
      bio: 'Founder & Lead Technician at Riz.Net Official with 10+ years of experience in laptop, smartphone, and data recovery. Certified Apple and Microsoft repair specialist.',
      expertise: ['Laptop Repair', 'Data Recovery', 'iPhone Repair', 'Android Troubleshooting', 'Windows System'],
      certification: ['Apple Certified Technician', 'Microsoft Certified Professional', 'CompTIA A+'],
      years_experience: 10,
      avatar_url: 'https://riznetofficial.com/assets/foto-teknisi.webp',
      social_links: {
        twitter: 'https://twitter.com/rizelwinhaner',
        linkedin: 'https://linkedin.com/in/rizelwinhaner',
        github: 'https://github.com/rizelwinhaner',
      },
      verified: true,
    },
  ];

  for (const author of authors) {
    const { data, error } = await supabase
      .from('authors')
      .upsert(author, { onConflict: 'slug' });
    
    if (error) console.error(`Error seeding ${author.full_name}:`, error);
    else console.log(`✓ Seeded: ${author.full_name}`);
  }
}

seedAuthors();