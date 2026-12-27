interface TagConfig {
  keyword: string;
  tags: string[];
  priority: number;
}

const TAG_PATTERNS: TagConfig[] = [
  { keyword: 'windows', tags: ['Windows', 'Windows 11', 'Windows 10', 'Microsoft', 'OS', 'Operating System'], priority: 1 },
  { keyword: 'linux', tags: ['Linux', 'Ubuntu', 'Debian', 'Open Source', 'Terminal'], priority: 1 },
  { keyword: 'macos|mac', tags: ['macOS', 'Apple', 'MacBook', 'iMac', 'Apple Silicon'], priority: 1 },
  
  { keyword: 'laptop', tags: ['Laptop', 'Notebook', 'Portable', 'Hardware', 'Computer'], priority: 1 },
  { keyword: 'hp|smartphone|android|iphone', tags: ['Smartphone', 'Android', 'iPhone', 'Mobile', 'HP', 'Gadget'], priority: 1 },
  { keyword: 'ssd|hdd|hardisk', tags: ['Storage', 'SSD', 'HDD', 'Hard Disk', 'Data Storage', 'NVMe'], priority: 1 },
  { keyword: 'ram|memory', tags: ['RAM', 'Memory', 'DDR4', 'DDR5', 'Hardware Upgrade'], priority: 1 },
  { keyword: 'cpu|processor', tags: ['CPU', 'Processor', 'Intel', 'AMD', 'Chipset', 'Hardware'], priority: 1 },
  
  { keyword: 'wifi|internet|network', tags: ['WiFi', 'Internet', 'Network', 'Connectivity', 'Router', 'LAN'], priority: 1 },
  { keyword: 'bluetooth', tags: ['Bluetooth', 'Wireless', 'Connectivity', 'Pairing'], priority: 1 },
  
  { keyword: 'error|bsod|blue screen', tags: ['Error', 'BSOD', 'Blue Screen', 'Crash', 'Troubleshooting', 'Debug'], priority: 1 },
  { keyword: 'slow|lemot|lambat', tags: ['Performance', 'Slow PC', 'Optimization', 'Speed Up', 'Troubleshooting'], priority: 1 },
  { keyword: 'overheat|panas', tags: ['Overheating', 'Cooling', 'Thermal', 'Temperature', 'Hardware Care'], priority: 1 },
  
  { keyword: 'driver|drivers', tags: ['Driver', 'Device Driver', 'Software', 'Update', 'Installation'], priority: 1 },
  { keyword: 'update|upgrade', tags: ['Update', 'Upgrade', 'Software Update', 'Version', 'Latest'], priority: 1 },
  { keyword: 'install|instalasi', tags: ['Installation', 'Install', 'Setup', 'Software', 'Configuration'], priority: 1 },
  
  { keyword: 'virus|malware|antivirus', tags: ['Security', 'Virus', 'Malware', 'Antivirus', 'Protection', 'Cybersecurity'], priority: 1 },
  { keyword: 'password|login|auth', tags: ['Security', 'Password', 'Login', 'Authentication', 'Account'], priority: 1 },
  
  { keyword: 'backup|recover|restore', tags: ['Backup', 'Data Recovery', 'Restore', 'Data Protection', 'File Recovery'], priority: 1 },
  { keyword: 'data|file', tags: ['Data', 'File Management', 'Storage', 'Organization'], priority: 1 },
  
  { keyword: 'asus', tags: ['ASUS', 'Laptop ASUS', 'ROG', 'ZenBook', 'Brand'], priority: 2 },
  { keyword: 'lenovo', tags: ['Lenovo', 'ThinkPad', 'Legion', 'Laptop Lenovo', 'Brand'], priority: 2 },
  { keyword: 'hp|dell|acer', tags: ['Brand', 'Laptop', 'Manufacturer'], priority: 2 },
  { keyword: 'samsung|xiaomi|oppo|vivo', tags: ['Smartphone', 'Android', 'Brand', 'Mobile'], priority: 2 },
  
  { keyword: 'bios|uefi', tags: ['BIOS', 'UEFI', 'Firmware', 'Boot', 'System Configuration'], priority: 1 },
  { keyword: 'registry', tags: ['Windows Registry', 'System', 'Configuration', 'Advanced'], priority: 1 },
  { keyword: 'command|cmd|terminal', tags: ['Command Line', 'Terminal', 'CMD', 'PowerShell', 'CLI'], priority: 1 },
  
  { keyword: 'tidak bisa|tidak mau|gagal', tags: ['Troubleshooting', 'Problem Solving', 'Fix', 'Solution'], priority: 1 },
  { keyword: 'cara|how to|tutorial', tags: ['Tutorial', 'Guide', 'How To', 'Step by Step', 'Tips'], priority: 1 },
  { keyword: 'service|repair|perbaikan', tags: ['Service', 'Repair', 'Perbaikan', 'Technician', 'Maintenance'], priority: 1 },
];

const COMMON_TAGS = [
  'Teknologi',
  'IT Support',
  'Teknisi',
  'IT',
  'Computer',
  'Tips',
  'Tutorial',
  'Guide',
  'Help',
  'Solution',
  'Jakarta',
  'Indonesia',
  'Service Center',
  'Professional',
  'Expert',
  'Certified',
];

export function extractTagsFromContent(
  title: string,
  content: string,
  existingTags: string[] = [],
  minTags: number = 20
): string[] {
  const detectedTags = new Set<string>();
  const textToSearch = `${title} ${content}`.toLowerCase();
  
  existingTags.forEach(tag => detectedTags.add(tag));
  
  TAG_PATTERNS.forEach(({ keyword, tags, priority }) => {
    const regex = new RegExp(`\\b(${keyword})\\b`, 'i');
    if (regex.test(textToSearch)) {
      tags.forEach(tag => detectedTags.add(tag));
    }
  });
  
  const technicalPatterns = [
    /\bwindows\s*(11|10|8|7)\b/gi,
    /\b(android|ios|iphone|ipad)\b/gi,
    /\b(ssd|hdd|nvme|sata)\b/gi,
    /\b(ram|ddr4|ddr5)\s*(\d+gb)?\b/gi,
    /\b(intel|amd)\s*(core|i\d+|ryzen)?\b/gi,
    /\b(wifi|bluetooth|ethernet)\b/gi,
    /\b(usb|hdmi|displayport)\b/gi,
    /\b(driver|firmware|bios|uefi)\b/gi,
    /\b(error|bsod|crash|freeze)\b/gi,
    /\b(install|update|upgrade)\b/gi,
  ];
  
  technicalPatterns.forEach(pattern => {
    const matches = textToSearch.match(pattern);
    if (matches) {
      matches.forEach(match => {
        const tag = match.trim().toUpperCase();
        if (tag.length > 2) detectedTags.add(tag);
      });
    }
  });
  
  if (detectedTags.size < minTags) {
    COMMON_TAGS.forEach(tag => {
      if (detectedTags.size >= minTags) return;
      detectedTags.add(tag);
    });
  }
  
  detectedTags.add('Service Resmi');
  detectedTags.add('Garansi');
  detectedTags.add('Teknisi Profesional');
  detectedTags.add('Riz.Net');
  
  const tagArray = Array.from(detectedTags);
  
  return tagArray.slice(0, Math.max(minTags, 25));
}

export function generateTagSchema(tags: string[], articleUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: tags.map((tag, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: tag,
      url: `${articleUrl}?tag=${encodeURIComponent(tag.toLowerCase().replace(/\s+/g, '-'))}`,
    })),
    numberOfItems: tags.length,
  };
}