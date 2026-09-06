// lib/constants/seo-tags.ts

export const RIZGATES_SEO_TAGS = {
  visible: [
    "Full-Stack Development", "Next.js Architecture", "TypeScript", "React Ecosystem",
    "Micro-Soldering", "Logic Board Repair", "Data Recovery Specialist", "Hardware Diagnostics",
    "Cybersecurity Practices", "Web Performance Optimization", "Tech Content Creation",
    "System Administration", "Device Troubleshooting", "UI/UX Engineering", "Cloud Infrastructure",
    "API Integration", "SEO Technical Audits", "Open Source Contributor", "Agile Methodology",
    "Enterprise Tech Support", "Jakarta Tech Repair", "Indonesian Developer",
    "Riz.Net Official", "Rizelwinhaner", "Rizgates"
  ],

  hidden: [
    "PCB Level Repair", "IC Replacement", "BGA Reballing", "Multimeter Diagnostics",
    "Oscilloscope Testing", "Thermal Imaging Analysis", "Battery Calibration", 
    "Screen Bonding", "Water Damage Treatment", "Corrosion Removal", "Jumper Wire Fix",
    "NAND Flash Programming", "EEPROM Repair", "Power Management IC", "Charging Port Repair",
    "Audio Amplifier Fix", "Display Driver IC", "Touchscreen Digitizer", "Face ID Repair",
    "Motherboard Trace Repair", "Capacitor Replacement", "Resistor SMD", "Firmware Flashing",
    
    "Server Side Rendering", "Static Site Generation", "Edge Functions", "Vercel Deployment",
    "Tailwind CSS", "Shadcn/UI", "PostgreSQL Database", "Supabase Backend", "REST API Design",
    "GraphQL Integration", "Authentication Systems", "OAuth Implementation", "JWT Security",
    "Responsive Web Design", "Progressive Web Apps", "Core Web Vitals", "Lighthouse Optimization",
    "Accessibility WCAG", "Cross-Browser Compatibility", "Git Version Control", "CI/CD Pipelines",
    "Docker Containerization", "Linux System Admin", "Nginx Configuration", "DNS Management",
    
    "Penetration Testing Basics", "OWASP Top 10", "Secure Coding Practices", "Data Encryption",
    "GDPR Compliance", "UU PDP Indonesia", "Privacy Policy Drafting", "Malware Analysis",
    "Phishing Prevention", "Two-Factor Authentication", "Password Manager Setup",
    "Network Security Audit", "Firewall Configuration", "VPN Implementation", "SSL/TLS Certificates",
    
    "Technical Writing", "Documentation Standards", "Tutorial Creation", "Video Editing",
    "YouTube Tech Reviews", "Blog SEO Strategy", "Affiliate Marketing Disclosure",
    "DMCA Compliance", "Editorial Guidelines", "Fact-Checking Process", "Peer Review",
    "Community Building", "Mentorship Programs", "Code Review Best Practices",
    
    "On-Site Tech Service Jakarta", "Depok Computer Repair", "Corporate IT Support",
    "Small Business Tech Solutions", "Freelance Developer Indonesia", "ATEI Certified Technician",
    "Apple Certified Mac Technician", "Microsoft Certified Professional", "CompTIA A+",
    "Customer Satisfaction Guarantee", "Transparent Pricing Model", "Warranty Management",
    "Inventory Tracking", "Service Ticketing System", "Client Relationship Management"
  ]
};

export const getAllTags = () => [...RIZGATES_SEO_TAGS.visible, ...RIZGATES_SEO_TAGS.hidden];