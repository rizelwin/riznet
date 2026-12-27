// data/tiktok-products.ts

export type TikTokProduct = {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: string;
  affiliateLink: string;
  image: string;
  keywords: string[];
  tags: string[];
  rating?: number;
  sold?: string;
  priority: number;
};

function formatPrice(price: number): string {
  return `Rp ${price.toLocaleString('id-ID')}`;
}

export const TIKTOK_PRODUCTS: TikTokProduct[] = [
  {
    id: 'lcd-oppo-a1k-original',
    name: '[ORIGINAL 100%] LCD OPPO A1K / Realme C2 Full Set Touchscreen',
    brand: 'SAIONE',
    category: 'sparepart',
    price: formatPrice(103800),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTyyK4opmj-WmP6C/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/b0d3185585b448ef8b67d484e5f93254~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['lcd', 'touchscreen', 'oppo a1k', 'realme c2', 'original', 'layar hd', 'ganti layar', 'servis hp', 'saione'],
    tags: ['sparepart', 'repair', 'screen-replacement', 'budget', 'original'],
    rating: 4.8,
    sold: '500+',
    priority: 8,
  },
  {
    id: 'infinix-smart-20',
    name: 'Infinix Smart 20 4/256GB - Helio G81 - 6.78" - 5200mAh',
    brand: 'Infinix',
    category: 'smartphone',
    price: formatPrice(1299000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BThGwfU3hB-OqEKD/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/00a4c740a5614f20954f7b8a4b47f7f5~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['infinix', 'smart 20', 'hp infinix', 'ram 4gb', 'storage 256gb', 'helio g81', 'ip64'],
    tags: ['infinix', 'budget', 'large-storage'],
    rating: 4.7,
    sold: '500+',
    priority: 8,
  },
  {
    id: 'samsung-a27-5g',
    name: 'Samsung Galaxy A27 5G 8/256GB - AI Phone - IP64',
    brand: 'Samsung',
    category: 'smartphone',
    price: formatPrice(3499000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTknH92gkx-fPPO3/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/b428aa52a634493f8cf87b2aab780f8c~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['samsung', 'a27', 'galaxy a27', '5g', 'ai phone', 'ip64', '5000mah'],
    tags: ['samsung', '5g', 'mid-range', 'water-resistant'],
    rating: 4.8,
    sold: '1k+',
    priority: 9,
  },
  {
    id: 'xiaomi-17t-pro',
    name: 'Xiaomi 17T Pro 12/512GB - Dimensity 9500 - Leica Lens',
    brand: 'Xiaomi',
    category: 'smartphone',
    price: formatPrice(8999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTSa5am1SH-oEE0z/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/64ea677dbfd3407183501c4b120f082f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['xiaomi', '17t pro', 'leica', 'dimensity 9500', 'kamera telephoto', '144hz', '100w charging'],
    tags: ['xiaomi', 'flagship', 'camera-phone', 'gaming'],
    rating: 4.9,
    sold: '300+',
    priority: 10,
  },
  {
    id: 'oppo-reno-15f',
    name: 'OPPO Reno 15F 5G 12/256GB - Garansi Resmi',
    brand: 'OPPO',
    category: 'smartphone',
    price: formatPrice(4299000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTSWGkpCu4-PyUVC/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/c565c96a116a4d03a39da201d404261e~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['oppo', 'reno 15f', '5g', 'garansi resmi'],
    tags: ['oppo', '5g', 'mid-range', 'camera'],
    rating: 4.7,
    sold: '200+',
    priority: 8,
  },
  {
    id: 'vivo-v70-fe',
    name: 'Vivo V70 FE 5G 12/256GB - Garansi Resmi',
    brand: 'Vivo',
    category: 'smartphone',
    price: formatPrice(4599000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTANxCpjmd-HRhEU/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/ef0142f269084a44940b1e1ef3b618d9~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['vivo', 'v70 fe', '5g', 'promo live', 'garansi resmi'],
    tags: ['vivo', '5g', 'mid-range', 'selfie'],
    rating: 4.6,
    sold: '150+',
    priority: 7,
  },
  {
    id: 'iphone-13-pro-max',
    name: 'iPhone 13 Pro Max 128GB/256GB/512GB/1TB - Fullset',
    brand: 'Apple',
    category: 'smartphone',
    price: formatPrice(12999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTAkKtfR6F-bv2oX/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/a1f4e7871ab04cdc86ce1fa94ade434d~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['iphone', 'apple', '13 pro max', 'fullset', 'all sim', 'ios'],
    tags: ['apple', 'premium', 'second', 'ios'],
    rating: 4.8,
    sold: '50+',
    priority: 9,
  },
  {
    id: 'asus-rog-x870e',
    name: 'ASUS ROG STRIX X870E-A GAMING WIFI7 NEO',
    brand: 'ASUS',
    category: 'motherboard',
    price: formatPrice(5999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTADeo1GaK-2AznY/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/c67fa1df67a44158a67080f7844eedb2~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['asus', 'rog', 'x870e', 'wifi7', 'motherboard', 'gaming', 'amd'],
    tags: ['asus', 'gaming', 'high-end', 'wifi7'],
    rating: 4.9,
    sold: '50+',
    priority: 9,
  },
  {
    id: 'lenovo-legion-5-15iax10',
    name: 'Lenovo Legion 5 15IAX10 - Ultra 7 - RTX5070 - 32GB',
    brand: 'Lenovo',
    category: 'laptop',
    price: formatPrice(25999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTAHtTwXLh-PlX6s/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/557d1e6d504242f3b55ef44ef1ff0712~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['lenovo', 'legion 5', 'rtx5070', 'intel core ultra 7', '32gb ram', 'gaming laptop'],
    tags: ['lenovo', 'gaming', 'next-gen-gpu', 'high-end'],
    rating: 4.9,
    sold: '20+',
    priority: 10,
  },
  {
    id: 'acer-predator-helios-300',
    name: 'Acer Predator Helios 300 - i7-11800H - RTX3060',
    brand: 'Acer',
    category: 'laptop',
    price: formatPrice(15999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTAgmyaR97-GHqDE/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9c500da9e1744b8485244dc37ec74d4f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['acer', 'predator', 'helios 300', 'i7-11800h', 'rtx3060', 'gaming laptop'],
    tags: ['acer', 'gaming', 'mid-high-end'],
    rating: 4.7,
    sold: '100+',
    priority: 8,
  },
  {
    id: 'msi-katana-gf76',
    name: 'MSI Katana GF76 - i7 Gen11 - RTX3050 - 144Hz',
    brand: 'MSI',
    category: 'laptop',
    price: formatPrice(12999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDYSnqV1w-zTRwm/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/c8f26ed30978495d842b30f1c8d7faf1~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['msi', 'katana', 'gf76', 'i7 gen11', 'rtx3050', '144hz', 'gaming laptop'],
    tags: ['msi', 'gaming', 'mid-range'],
    rating: 4.6,
    sold: '80+',
    priority: 7,
  },
  {
    id: 'advan-pixwar',
    name: 'ADVan Pixwar - Ryzen 7 8745HS - Touchscreen - WiFi 6',
    brand: 'ADVan',
    category: 'laptop',
    price: formatPrice(8999000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDMo5N74C-555OU/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/89d47851f59b415e8ef9b740432aea62~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['advan', 'pixwar', 'ryzen 7 8745hs', 'touchscreen', 'gaming laptop', 'lightweight', 'wifi6'],
    tags: ['advan', 'gaming', 'budget-gaming', 'local-brand'],
    rating: 4.5,
    sold: '60+',
    priority: 7,
  },
  {
    id: 'thermal-paste-gd900',
    name: 'Thermal Paste GD900 Grease Grey - CPU/GPU/Laptop',
    brand: 'Generic',
    category: 'accessories',
    price: formatPrice(25000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDukN8Jy6-iUjRQ/',
    image:
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/7a942730faeb4e91bdb0eddd0c846b02~tplv-o3syd03w52-resize-jpeg:800:800.jpeg',
    keywords: ['thermal paste', 'gd900', 'pasta thermal', 'overheating', 'panas', 'cpu', 'gpu'],
    tags: ['cooling', 'maintenance', 'universal', 'budget'],
    rating: 4.8,
    sold: '5k+',
    priority: 8,
  },
  {
    id: 'deepcool-lm240',
    name: 'Deepcool LM240 Liquid Cooling - IPS Display 2.4"',
    brand: 'DeepCool',
    category: 'cooling',
    price: formatPrice(1299000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDXdph31p-wzMSB/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/1847cd935a0b46218e97e9f3830c392e~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['deepcool', 'lm240', 'liquid cooling', 'aio', 'ips display', 'rgb', 'pc cooling'],
    tags: ['cooling', 'pc-build', 'high-end', 'rgb'],
    rating: 4.9,
    sold: '100+',
    priority: 9,
  },
  {
    id: 'tp-link-archer-be400',
    name: 'TP-Link Archer BE400 - WiFi 7 - BE6500 - Dual Band',
    brand: 'TP-Link',
    category: 'networking',
    price: formatPrice(1899000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDnNtFjvC-KNKWm/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/760c4a68656c4fd2bc14b64b31cb0e0d~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['tp-link', 'archer be400', 'wifi 7', 'be6500', 'router', 'dual band', 'easymesh'],
    tags: ['networking', 'wifi7', 'high-speed', 'home'],
    rating: 4.8,
    sold: '200+',
    priority: 9,
  },
  {
    id: 'wifi-repeater-1200m',
    name: '1200M Wifi Repeater - Wireless 5G Extender - COD',
    brand: 'Generic',
    category: 'networking',
    price: formatPrice(150000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDnY1ohsr-TI17d/',
    image:
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/fec16ee89e564306b36fa6bfcc3d9f7a~tplv-o3syd03w52-resize-jpeg:800:800.jpeg',
    keywords: ['wifi repeater', 'extender', 'sinyal lemah', 'wireless', '5g', 'cod'],
    tags: ['networking', 'budget', 'signal-booster'],
    rating: 4.3,
    sold: '2k+',
    priority: 6,
  },
  {
    id: 'usb-wifi-mt7601',
    name: 'USB Wifi MT7601 - 150Mbps - Adapter STB/PC/Laptop',
    brand: 'Generic',
    category: 'networking',
    price: formatPrice(75000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTDERxQdVT-U3Y9S/',
    image:
      'https://p16-oec-va.ibyteimg.com/tos-maliva-i-o3syd03w52-us/98925436b0ce425e999b85b6a7482751~tplv-o3syd03w52-resize-jpeg:800:800.jpeg',
    keywords: ['usb wifi', 'mt7601', 'adapter', '150mbps', 'stb', 'pc', 'laptop', 'driver wifi'],
    tags: ['networking', 'adapter', 'ultra-budget'],
    rating: 4.2,
    sold: '3k+',
    priority: 5,
  },
  {
    id: 'adata-legend-710',
    name: 'ADATA SSD LEGEND 710 - PCIe 3.0 M.2 - 256GB/512GB/1TB/2TB',
    brand: 'ADATA',
    category: 'storage',
    price: formatPrice(350000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTUDpSYePv-qMzA3/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/d2e3474b8099422eafe3766169884488~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['adata', 'ssd', 'legend 710', 'm.2', 'pcie 3.0', 'nvme', 'upgrade ssd'],
    tags: ['storage', 'ssd', 'budget', 'upgrade'],
    rating: 4.7,
    sold: '1k+',
    priority: 7,
  },
  {
    id: 'sandisk-ultra-dual-luxe',
    name: 'SanDisk Ultra Dual Drive Luxe - OTG Type-C - 1TB - 400MB/s',
    brand: 'SanDisk',
    category: 'storage',
    price: formatPrice(1599000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTUjjHomH8-d1abd/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/3acf36b83b50404cb35ba1b0a75e2d5f~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['sandisk', 'flashdisk', 'otg', 'type-c', 'usb 3.2', '400mb/s', 'backup hp'],
    tags: ['storage', 'portable', 'otg', 'fast-transfer'],
    rating: 4.8,
    sold: '800+',
    priority: 8,
  },
  {
    id: 'seagate-expansion-4tb',
    name: 'Seagate Expansion - Hardisk Eksternal 4TB - Hitam',
    brand: 'Seagate',
    category: 'storage',
    price: formatPrice(1299000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTUSru6XQF-8jdfq/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/20218931fed9418bbb969ad6226bf006~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['seagate', 'hdd', 'external', '4tb', 'backup', 'hardisk bunyi', 'penyimpanan besar'],
    tags: ['storage', 'hdd', 'backup'],
    rating: 4.7,
    sold: '500+',
    priority: 7,
  },
  {
    id: 'ssk-sd300-portable-ssd',
    name: 'SSK SD300 - Portable SSD USB 3.2 - Type-C - 550MB/s',
    brand: 'SSK',
    category: 'storage',
    price: formatPrice(550000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTUgh4mYBo-bQoXx/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/7b1b54894fd94e2f9bd7b226e386536e~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['ssk', 'ssd portable', 'usb 3.2', 'type-c', '550mb/s', 'external ssd', 'cepat'],
    tags: ['storage', 'ssd', 'portable', 'fast'],
    rating: 4.6,
    sold: '300+',
    priority: 7,
  },
  {
    id: 'anker-prime-26250mah',
    name: 'Anker Prime Power Bank - 26250mAh - 300W - 3-Port',
    brand: 'Anker',
    category: 'accessories',
    price: formatPrice(2499000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTUcHBjVgn-t9ymd/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/e3056f02781f4c6ea69741da98e012f4~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['anker', 'powerbank', '26250mah', '300w', '3-port', 'portable charger', 'baterai eksternal'],
    tags: ['accessories', 'premium', 'high-capacity', 'fast-charging'],
    rating: 4.9,
    sold: '100+',
    priority: 9,
  },
  {
    id: 'rak-kabel-stainless',
    name: 'Rak Penyimpanan Kabel - Stainless Steel Under Desk - 40cm',
    brand: 'Generic',
    category: 'accessories',
    price: formatPrice(100000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTUcVTMNAY-HgQiN/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/3224c74c8e1f4bdf9b78785cac41fca9~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['rak kabel', 'cable management', 'stainless steel', 'under desk', 'organizer', 'rapi'],
    tags: ['accessories', 'organization', 'desk-setup', 'budget'],
    rating: 4.5,
    sold: '1k+',
    priority: 6,
  },
  {
    id: 'ugreen-charger-mfi-20w',
    name: 'UGREEN Charger MFI iPhone - PD Type-C to Lightning - 20W/30W',
    brand: 'UGREEN',
    category: 'accessories',
    price: formatPrice(150000),
    affiliateLink: 'https://vt.tokopedia.com/t/ZS9BTy2eeSPc4-dGmEL/',
    image:
      'https://p16-oec-sg.ibyteimg.com/tos-alisg-i-aphluv4xwc-sg/9931dde70b8a4f86adfd218915ea6e05~tplv-aphluv4xwc-resize-jpeg:800:800.jpeg',
    keywords: ['ugreen', 'charger', 'mfi', 'iphone', 'pd', 'type-c to lightning', 'fast charging', '20w'],
    tags: ['accessories', 'charging', 'apple-certified', 'budget'],
    rating: 4.7,
    sold: '2k+',
    priority: 7,
  },
];

export function getProductById(id: string): TikTokProduct | undefined {
  return TIKTOK_PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): TikTokProduct[] {
  return TIKTOK_PRODUCTS.filter((p) => p.category === category);
}

export function getProductsByTag(tag: string): TikTokProduct[] {
  return TIKTOK_PRODUCTS.filter((p) => p.tags.includes(tag));
}
