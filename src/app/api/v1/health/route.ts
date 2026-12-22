import { NextResponse } from "next/server";
import { getServerEnv, isAIConfigured, isSupabaseConfigured } from "@/lib/env";

export async function GET() {
  const env = getServerEnv();

  return NextResponse.json(
    {
      status: "ok",
      service: "kronik-dossier",
      version: "0.1.0",
      capabilities: {
        supabaseConnected: isSupabaseConfigured(),
        aiProviderConnected: isAIConfigured(),
        demoModeEnabled: env.KRONIK_DEMO_MODE,
      },
      timestamp: new Date().toISOString(),
    },
    { status: 200 }
  );
}
