import { NextResponse } from "next/server";
import { siteOrigin } from "@/lib/origin";
import { createClient } from "@/utils/supabase/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = siteOrigin(request);
  const code = searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return home(origin);
    console.error("[broke] sign-in link:", error.message);
  }
  return NextResponse.redirect(`${origin}/login?error=link`);
}

async function home(origin: string) {
  return NextResponse.redirect(`${origin}/`);
}
