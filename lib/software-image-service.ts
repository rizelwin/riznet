// lib/software-image-service.ts
import { SoftwareItem } from '@/app/(main)/downloads/_data/software';

interface CachedImage {
  url: string;
  timestamp: number;
  type: string;
}

export class SoftwareImageService {
  private static cache: Map<string, CachedImage> = new Map();
  private static CACHE_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days

  static async fetchImage(software: SoftwareItem): Promise<string> {
    const cached = this.cache.get(software.id);
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.url;
    }

    try {
      const response = await fetch(
        `/api/fetch-software-image?url=${encodeURIComponent(software.officialUrl)}&id=${software.id}`
      );
      const data = await response.json();

      if (data.imageUrl) {
        this.cache.set(software.id, {
          url: data.imageUrl,
          timestamp: Date.now(),
          type: data.type,
        });
        return data.imageUrl;
      }
    } catch (error) {
      console.error(`Failed to fetch image for ${software.name}:`, error);
    }

    return this.getFallbackImage(software.category);
  }

  static getFallbackImage(category: string): string {
    const fallbacks: Record<string, string> = {
      windows: '/assets/icons/windows-tool.png',
      drivers: '/assets/icons/driver.png',
      'laptop-tools': '/assets/icons/laptop.png',
      'mobile-tools': '/assets/icons/mobile.png',
      'data-recovery': '/assets/icons/recovery.png',
      antivirus: '/assets/icons/security.png',
      network: '/assets/icons/network.png',
      partition: '/assets/icons/disk.png',
      burning: '/assets/icons/cd.png',
      remote: '/assets/icons/remote.png',
      monitoring: '/assets/icons/monitor.png',
      development: '/assets/icons/code.png',
    };

    return fallbacks[category] || '/assets/icons/default.webp';
  }

  static preloadImages(softwareList: SoftwareItem[]): void {
    softwareList.forEach((software) => {
      this.fetchImage(software).catch(() => {
      });
    });
  }
}