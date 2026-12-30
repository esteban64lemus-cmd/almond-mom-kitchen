"use server";

import { createClient } from "@/utils/supabase/server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

export async function signUp(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const email = formData.get("email")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const fullName = formData.get("fullName")?.toString() ?? "";

  if (!email || !password || !fullName) {
    return { error: "Missing required fields." };
  }

  // Send the confirm link back to the site the visitor signed up on, so it
  // never falls back to a protected *.vercel.app URL or localhost.
  const headerList = await headers();
  const origin =
    process.env.NEXT_PUBLIC_SITE_URL ||
    headerList.get("origin") ||
    "https://www.almondmom.online";

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
      emailRedirectTo: `${origin}/auth/callback?next=/setup`,
    },
  });

  if (error) {
    return { error: error.message };
  }

  // Email confirmation is on, so there is no session yet. Tell the visitor to
  // check their inbox instead of sending them to a page that bounces them.
  if (!data.session) {
    return {
      checkEmail:
        "Almost there! We sent you an email. Tap the link in it to finish joining.",
    };
  }

  redirect("/setup");
}

export async function signIn(formData: FormData) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const email = formData.get("email")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";

  if (!email || !password) {
    return { error: "Missing required fields." };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

export async function signOut() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);
  await supabase.auth.signOut();
  redirect("/login");
}

export async function updateProfile(data: {
  fullName?: string;
  wellnessGoals?: string[];
  dietaryRestrictions?: string[];
  onboardingCompleted?: boolean;
}) {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { error: "Not authenticated" };

  const { error } = await supabase
    .from("profiles")
    .update({
      full_name: data.fullName,
      wellness_goals: data.wellnessGoals,
      dietary_restrictions: data.dietaryRestrictions,
      onboarding_completed: data.onboardingCompleted,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (error) {
    return { error: error.message };
  }

  return { success: true };
}

export async function getUserProfile() {
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) return null;
  return data;
}
