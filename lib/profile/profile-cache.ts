import type { UserProfile } from "@/types";

const CACHE_DURATION = 30_000;

type CacheItem = {

    expires: number;

    promise: Promise<UserProfile | null>;

};

const cache = new Map<string, CacheItem>();

export function getCachedProfile(userId: string) {

    const item = cache.get(userId);

    if (!item) return null;

    if (Date.now() > item.expires) {

        cache.delete(userId);

        return null;

    }

    return item.promise;

}

export function setCachedProfile(

    userId: string,

    promise: Promise<UserProfile | null>

) {

    cache.set(userId, {

        expires: Date.now() + CACHE_DURATION,

        promise,

    });

}

export function clearCachedProfile(userId: string) {

    cache.delete(userId);

}

export function clearProfileCache() {

    cache.clear();

}