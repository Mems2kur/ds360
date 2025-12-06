"use server";
import { NextRequest, NextResponse } from "next/server";
import { helloWorld } from "../../../lib/ai/tensorflow";

export async function GET(request: NextRequest) {
  try {
    const status = helloWorld();
    return NextResponse.json({ success: true, status });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to get model status" },
      { status: 500 }
    );
  }
}
