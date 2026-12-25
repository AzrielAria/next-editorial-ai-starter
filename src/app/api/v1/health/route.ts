import { connection, NextResponse } from "next/server";
import { getServerEnv, isAIConfigured, isSupabaseConfigured } from "@/lib/env";

export async function GET() {
  await connection();
  const env = getServerEnv();

  return NextResponse.json(
    {
      status: "ok",
      service: "next-editorial-ai-starter",
      version: "1.0.0",
      capabilities: {
        supabaseConnected: isSupabaseConfigured(),
        aiProviderConnected: isAIConfigured(),
        demoModeEnabled: env.KRONIK_DEMO_MODE,
      },
      timestamp: new Date().toISOString(),
    },
    { status: 200, headers: { "Cache-Control": "no-store" } }
  );
}
