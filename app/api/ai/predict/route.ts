"use server";
import { NextRequest, NextResponse } from "next/server";
import { helloWorld } from "../../../lib/ai/tensorflow";

export async function POST(request: NextRequest) {
  try {
    const { data } = await request.json();

    // Load model if not already loaded
    // await loadModel("file://./public/models/model.json");
    await helloWorld();

    // const result = await predict(data);
    const result = await helloWorld();

    return NextResponse.json({
      success: true,
      prediction: result,
    });
  } catch (error) {
    console.error("Prediction error:", error);
    return NextResponse.json(
      { success: false, error: "Prediction failed" },
      { status: 500 }
    );
  }
}
