import { NextResponse } from "next/server";
import { getPocketBaseUrl } from "@/lib/pocketbase";

interface PocketBaseHealthResult {
  reachable: boolean;
  url: string;
  status?: number;
  error?: string;
}

async function checkPocketBaseHealth(): Promise<PocketBaseHealthResult> {
  const url = getPocketBaseUrl();
  try {
    const response = await fetch(`${url.replace(/\/$/, "")}/api/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(2000),
    });
    return {
      reachable: response.ok,
      url,
      status: response.status,
    };
  } catch (error) {
    return {
      reachable: false,
      url,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function GET() {
  const pocketbase = await checkPocketBaseHealth();

  return NextResponse.json(
    {
      status: "ok",
      service: "couple-space-web",
      timestamp: new Date().toISOString(),
      pocketbase,
    },
    { status: 200 }
  );
}
