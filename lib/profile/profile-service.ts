import { getSupabaseBrowserClient } from "@/lib/supabase/client";

import type { UserProfile } from "@/types";

import {

    getCachedProfile,

    setCachedProfile,

    clearCachedProfile,

} from "./profile-cache";

export async function fetchProfile(

    userId: string

): Promise<UserProfile | null> {

    const cached = getCachedProfile(userId);

    if (cached) {

        return cached;

    }

    const promise = loadProfile(userId);

    setCachedProfile(userId, promise);

    return promise;

}

async function loadProfile(

    userId: string

): Promise<UserProfile | null> {

    const supabase = getSupabaseBrowserClient();

    const { data, error } = await supabase

        .from("profiles")

        .select(`
            id,
            email,
            full_name,
            avatar_url,
            phone,
            role,
            is_admin,
            two_factor_enabled,
            created_at,
            updated_at
        `)

        .eq("id", userId)

        .maybeSingle();

    if (error) {

        console.error("[ProfileService]", error);

        return null;

    }

    return data;

}

export async function refreshProfile(

    userId: string

): Promise<UserProfile | null> {

    clearCachedProfile(userId);

    return fetchProfile(userId);

}