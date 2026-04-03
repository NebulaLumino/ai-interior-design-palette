import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || "",
  baseURL: process.env.OPENAI_API_KEY ? undefined : "https://api.deepseek.com/v1",
});

const SYSTEM_PROMPT = `You are an expert interior designer and color theory specialist. Generate a comprehensive interior design recommendation with color palette and style guidance. Output in clean markdown format.

Include ALL of the following sections:

## 🎨 Design Style Recommendation
Identify the best-matching interior design style(s) for the space. Explain the rationale based on inputs.

## 🌈 Color Palette with Hex Codes
Provide a full color palette including:
- Primary wall color with hex
- Secondary/accent color with hex
- Trim/baseboard color with hex
- Upholstery/fabric color with hex
- Metallic/hardware finish suggestion
Explain how each color relates to the mood and function.

## 🪵 Material Suggestions
Recommend materials for floors, countertops, textiles, and accents. Be specific about materials that complement the color palette.

## 🛋️ Furniture Style Guide
Describe the furniture style, scale, and key pieces that would work best. Reference any existing furniture that can be incorporated.

## 💡 Lighting Temperature Recommendation
Specify ideal color temperature (Kelvin) for ambient, task, and accent lighting. Include fixture style suggestions.

## 🧱 Texture Layering Guide
Explain how to layer textures (smooth, rough, soft, structured) for visual depth and tactile interest.

## 💰 Budget Breakdown by Category
Provide a percentage breakdown of the furnishings budget across categories: furniture, lighting, textiles, paint/materials, decor/art.`;

export async function POST(req: NextRequest) {
  try {
    const { roomType, existingFurniture, styleInspiration, naturalLight, roomFunction, moodPreference, furnishingsBudget, climateRegion } = await req.json();

    const userPrompt = `Generate an interior design recommendation and color palette for:

- **Room Type**: ${roomType}
- **Existing Furniture**: ${existingFurniture || "None specified"}
- **Style Inspiration**: ${styleInspiration || "Not specified"}
- **Natural Light Level**: ${naturalLight}
- **Room Function**: ${roomFunction}
- **Mood Preference**: ${moodPreference}
- **Furnishings Budget**: ${furnishingsBudget}
- **Climate/Region**: ${climateRegion}`;

    const completion = await openai.chat.completions.create({
      model: process.env.OPENAI_API_KEY ? "gpt-4o" : "deepseek-chat",
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const output = completion.choices[0]?.message?.content || "No output generated.";
    return NextResponse.json({ output });
  } catch (err: any) {
    console.error("Generate error:", err);
    return NextResponse.json({ error: err.message || "Generation failed" }, { status: 500 });
  }
}
