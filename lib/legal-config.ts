export const LEGAL_CONFIG = {
  documentNumber: process.env.NEXT_PUBLIC_LEGAL_DOC_NUMBER || 'RES/CV-RT/2026/001',
  ratificationDate: process.env.NEXT_PUBLIC_LEGAL_DATE || 'June 11, 2026',
  currentYear: new Date().getFullYear(),
  entity: {
    name: 'CV Rizelwinhaner Teknologi',
    address: 'Jl. Melati No.10, Jakarta Pusat, DKI Jakarta 10110, Indonesia',
    email: 'rizelwinhaner@gmail.com',
    whatsapp: '+62 822-5766-0240',
    website: 'https://riznetofficial.com',
  },
  founder: {
    name: 'Rizelwinhaner',
    title: 'Founder & Chief Executive Officer',
    credential: 'ATEI-Certified Electronics Technician',
  },
} as const;