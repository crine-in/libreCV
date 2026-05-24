import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { ResumeContent, ScoreMetrics } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const content: ResumeContent = body.content || body.resume?.content;

    if (!content) {
      return NextResponse.json({ error: "Missing resume content" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      // High-quality dynamic mock fallback that inspects the resume content and generates sector-aware feedback
      const scoreMetrics = generateMockMetrics(content);
      return NextResponse.json(scoreMetrics);
    }

    const ai = new GoogleGenerativeAI(apiKey);
    const model = ai.getGenerativeModel({
      model: "gemini-2.5-flash-lite",
      generationConfig: { responseMimeType: "application/json" }
    });

    const prompt = `You are an expert ATS (Applicant Tracking System) auditor, professional resume writer, and career strategist.
Analyze the following resume JSON content and calculate four scores out of 100:
1. ATS Compatibility (evaluates formatting, standard section naming, standard contact fields, keyword usage)
2. Readability (evaluates clarity, bullet formatting, sentence structure, conciseness)
3. Impact (evaluates action-oriented phrasing, presence of quantifiable metrics, percentages, achievements)
4. Completeness (checks if essential details are filled like email, phone, location, job descriptions, core skills, languages)

Also provide specific, actionable feedback list items, where each item has:
- "section": The name of the resume section (e.g. "Personal Details", "Work Experience", "Education", "Skills", "Languages", "Projects", "Summary")
- "type": "strength", "warning", or "improvement"
- "message": A concise evaluation of what was done well or needs attention.
- "suggestedFix": A high-quality, actionable rewrite or addition tailored strictly to their sector.

Make your feedback highly sector-agnostic and tailored precisely to the user's specific industry (e.g., if their title is related to farming/agriculture, suggest agronomical or crop yield metrics; if healthcare, suggest clinical or patient care metrics; if tech, software performance or scale; if hospitality, volume or satisfaction).

Resume Data:
${JSON.stringify(content, null, 2)}

You MUST respond with a single, valid JSON object matching this TypeScript interface exactly:
{
  "atsScore": number,
  "readabilityScore": number,
  "impactScore": number,
  "completenessScore": number,
  "feedback": Array<{
    "section": string,
    "type": "strength" | "warning" | "improvement",
    "message": string,
    "suggestedFix"?: string
  }>
}`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }]
    });

    const responseText = result.response.text().trim();

    try {
      const scoreMetrics: ScoreMetrics = JSON.parse(responseText);
      return NextResponse.json(scoreMetrics);
    } catch (parseError) {
      console.error("Failed to parse Gemini response as JSON:", responseText, parseError);
      // Fallback to mock if parsing fails
      return NextResponse.json(generateMockMetrics(content));
    }
  } catch (error: any) {
    console.error("Gemini analyze error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

function generateMockMetrics(content: ResumeContent): ScoreMetrics {
  const { personal, experience, education, projects, skills, languages } = content;

  // Calculate dynamic completeness
  let completenessScore = 60;
  const feedback: ScoreMetrics["feedback"] = [];

  // Personal Info Audit
  if (personal.fullName) completenessScore += 5;
  if (personal.email) {
    completenessScore += 5;
    feedback.push({
      section: "Personal Details",
      type: "strength",
      message: "Professional contact info is present, including a valid email address."
    });
  } else {
    feedback.push({
      section: "Personal Details",
      type: "warning",
      message: "Missing contact email address.",
      suggestedFix: "Add a professional email address (e.g., alex.rivera@example.com) in your contact information."
    });
  }

  if (personal.phone) completenessScore += 5;
  if (personal.summary && personal.summary.length > 50) {
    completenessScore += 5;
    feedback.push({
      section: "Summary",
      type: "strength",
      message: "Your professional summary provides a solid overview of your background."
    });
  } else {
    feedback.push({
      section: "Summary",
      type: "warning",
      message: "Professional summary is brief or missing.",
      suggestedFix: "Write a 3-4 sentence professional summary highlighting your key achievements, years of experience, and unique sector competencies."
    });
  }

  // Sector detection
  const title = (personal.title || "").toLowerCase();
  const isAgri = title.includes("agri") || title.includes("farm") || title.includes("soil") || title.includes("crop");
  const isTech = title.includes("engineer") || title.includes("developer") || title.includes("software") || title.includes("tech") || title.includes("code");
  const isHealthcare = title.includes("nurse") || title.includes("clinical") || title.includes("medical") || title.includes("doctor") || title.includes("health");
  const isCreative = title.includes("design") || title.includes("artist") || title.includes("creative") || title.includes("writer");

  let sectorName = "your professional sector";
  let sampleMetric = "quantifiable business results";
  let suggestedExperienceFix = "Include metrics like project scale, budgets, or efficiency gains.";

  if (isAgri) {
    sectorName = "Agriculture & Operations";
    sampleMetric = "crop yields, water reductions, acreage managed, or staff size";
    suggestedExperienceFix = "Detail the physical scale (e.g., 'Optimized yields on a 1,200-acre organic farm') and agronomical resource savings (e.g., 'Implemented soil IoT sensors, decreasing water consumption by 22%').";
  } else if (isTech) {
    sectorName = "Technology & Software";
    sampleMetric = "latency reductions, system scaling, cloud cost savings, or user growth";
    suggestedExperienceFix = "Quantify your engineering achievements (e.g., 'Architected microservices that improved API latency by 35% and scaled to handle 2M+ active sessions').";
  } else if (isHealthcare) {
    sectorName = "Healthcare & Clinical Services";
    sampleMetric = "patient satisfaction scores, readmission rates, clinical volume, or team size";
    suggestedExperienceFix = "Highlight clinical care volume and quality metrics (e.g., 'Coordinated care pathways for a 30-bed high-acuity ward, improving patient satisfaction ratings by 18%').";
  } else if (isCreative) {
    sectorName = "Creative & Media";
    sampleMetric = "audience engagement growth, client conversion rates, or award listings";
    suggestedExperienceFix = "Showcase creative impact and scale (e.g., 'Redesigned branding suite for 12 enterprise clients, resulting in an average 25% increase in click-through traffic').";
  }

  // Work Experience Audit
  let hasMetrics = false;
  if (experience && experience.length > 0) {
    completenessScore += 10;

    // Check if descriptions have numbers
    const descText = experience.map(e => e.description).join(" ");
    hasMetrics = /\d+%|\$\d+|\d+\s*acres|\d+\s*workers|\d+\s*beds|\d+\s*clients|\d+\s*weeks/.test(descText);

    if (hasMetrics) {
      feedback.push({
        section: "Work Experience",
        type: "strength",
        message: `Excellent use of quantifiable metrics throughout your ${sectorName} accomplishments.`
      });
    } else {
      feedback.push({
        section: "Work Experience",
        type: "improvement",
        message: `Accomplishment descriptions in your experience blocks lack specific metrics.`,
        suggestedFix: `Incorporate clear metrics related to ${sampleMetric}. For instance: ${suggestedExperienceFix}`
      });
    }
  } else {
    feedback.push({
      section: "Work Experience",
      type: "warning",
      message: "No professional experience entries found.",
      suggestedFix: "Add at least one professional work experience role to demonstrate career progression and hands-on skill usage."
    });
  }

  // Skills Audit
  if (skills && skills.length > 0 && skills.some(s => s.items.length > 0)) {
    completenessScore += 5;
    feedback.push({
      section: "Skills",
      type: "strength",
      message: "Skills are well-categorized, making them highly readable for HR recruiters and ATS scanners."
    });
  } else {
    feedback.push({
      section: "Skills",
      type: "warning",
      message: "No core skills or technical competencies are listed.",
      suggestedFix: "Create a skill category (e.g., 'Core Competencies' or 'Technical Expertise') and populate it with relevant professional skills."
    });
  }

  // Education Audit
  if (education && education.length > 0) {
    completenessScore += 5;
  } else {
    feedback.push({
      section: "Education",
      type: "warning",
      message: "Academic qualifications are missing.",
      suggestedFix: "Add your highest degree or educational qualifications, including school name, graduation dates, and field of study."
    });
  }

  completenessScore = Math.min(completenessScore, 100);

  // ATS and other scores
  const atsScore = hasMetrics ? 85 : 68;
  const readabilityScore = experience && experience.length > 1 ? 90 : 75;
  const impactScore = hasMetrics ? 88 : 55;

  return {
    atsScore,
    readabilityScore,
    impactScore,
    completenessScore,
    feedback
  };
}
