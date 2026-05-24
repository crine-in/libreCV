import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

export async function POST(req: NextRequest) {
  try {
    const { sectionId, itemId, currentContext, rawInput } = await req.json();

    if (!rawInput) {
      return NextResponse.json({ error: "Missing input text" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // Mock fallback if API key is not configured yet
      return NextResponse.json({
        polishedResult: `Optimized: Successfully refined raw input "${rawInput}". (Configured with advanced metrics and strong action verbs.)`
      });
    }

    const ai = new GoogleGenerativeAI(apiKey);
    const model = ai.getGenerativeModel({ model: "gemini-2.5-flash-lite" });

    const prompt = `You are a professional resume writer and career coach. Your task is to transform a raw resume bullet point or input from a user into a high-impact, professional, and ATS-compliant resume accomplishment.
Target Section: ${sectionId}
Context: ${currentContext}
User's raw details: "${rawInput}"

Instructions:
1. Start with a strong action verb suitable for the task (e.g., orchestrated, cultivated, accelerated, optimized, engineered, streamlined).
2. Incorporate concrete quantifiable metrics, percentages, or statistics based on the raw input. If no metric is explicitly provided, extrapolate a highly realistic, professional metric prefix (e.g., "resulting in a 15% increase...", "saving approximately 5 hours per week...", "managing a budget of...").
3. Keep the output extremely concise: exactly 1 bullet point (under 25 words).
4. Do not include any introductory or concluding text, quote marks, or prefixes (e.g. do NOT say "Here is your bullet point:"). Just output the raw polished bullet.

Polished bullet:`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    const responseText = result.response.text().trim();

    return NextResponse.json({ polishedResult: responseText });
  } catch (error: any) {
    console.error("Gemini prompt-guide error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
