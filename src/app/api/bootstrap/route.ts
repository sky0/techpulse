import { NextResponse } from "next/server";
import { loadBootstrap } from "@/lib/bootstrap";

export async function GET() {
  const data = await loadBootstrap();
  return NextResponse.json(data);
}
